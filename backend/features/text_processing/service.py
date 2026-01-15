"""Бизнес-логика обработки текста."""
import re
import torch
from pyaspeller import YandexSpeller
from transformers import T5ForConditionalGeneration, T5Tokenizer, AutoTokenizer
import textstat
from entities.processed_request.schema import ProcessingSettings
from typing import Dict, Optional
from collections import Counter

SUMMARIZATION_MODEL_NAME = "IlyaGusev/rut5_base_sum_gazeta"
SIMPLIFICATION_MODEL_NAME = "cointegrated/rut5-base-paraphraser"

_models_cache = {}

def get_model_and_tokenizer(model_name: str):
    """
    Ленивая загрузка моделей.
    Загружает модель в RAM только если её там ещё нет.
    """
    if model_name not in _models_cache:
        print(f"Загрузка модели {model_name} в память...")
        if "gazeta" in model_name:
            tokenizer = AutoTokenizer.from_pretrained(model_name)
        else:
            tokenizer = T5Tokenizer.from_pretrained(model_name)
            
        model = T5ForConditionalGeneration.from_pretrained(model_name)
        model.to("cpu")
            
        _models_cache[model_name] = (tokenizer, model)
        print(f"Модель {model_name} готова к работе.")
    
    return _models_cache[model_name]

def preload_models():
    """Вызвать эту функцию при старте приложения в PROD режиме"""
    get_model_and_tokenizer(SUMMARIZATION_MODEL_NAME)
    get_model_and_tokenizer(SIMPLIFICATION_MODEL_NAME)


def fix_spelling_text(text: str) -> str:
    """Исправление опечаток через YandexSpeller."""
    speller = YandexSpeller()
    try:
        fixed_text = speller.spelled(text)
        return fixed_text
    except Exception as e:
        print(f"Error in spelling correction: {e}")
        return text

def minimize_text_with_ai(text: str) -> str:
    """Упрощение (парафраз) через rut5-base-paraphraser."""
    import re
    tokenizer, model = get_model_and_tokenizer(SIMPLIFICATION_MODEL_NAME)
    
    # Разбиваем на предложения более аккуратно
    # Сохраняем разделители для правильного восстановления
    parts = re.split(r'([.!?]+\s*)', text)
    
    simplified_parts = []
    i = 0
    while i < len(parts):
        part = parts[i].strip()
        
        # Если это предложение (не разделитель)
        if part and not re.match(r'^[.!?]+\s*$', part):
            if len(part) > 10:
                inputs = tokenizer(
                    part,
                    return_tensors='pt',
                    padding=True,
                    truncation=True,
                    max_length=512
                )
                
                with torch.no_grad():
                    hypotheses = model.generate(
                        **inputs,
                        do_sample=True,
                        top_k=50,
                        top_p=0.92,
                        num_return_sequences=1,
                        repetition_penalty=1.4,
                        max_length=512,
                        temperature=0.85
                    )
                
                simplified = tokenizer.decode(hypotheses[0], skip_special_tokens=True).strip()
                # Удаляем знаки препинания в конце (добавим правильный позже)
                simplified = re.sub(r'[.!?]+$', '', simplified).strip()
                simplified_parts.append(simplified)
            else:
                simplified_parts.append(part)
        
        # Добавляем разделитель
        if i + 1 < len(parts) and re.match(r'^[.!?]+\s*$', parts[i + 1]):
            # Берем первый знак препинания и один пробел
            separator = parts[i + 1].strip()[0] if parts[i + 1].strip() else '.'
            simplified_parts.append(separator + ' ')
            i += 1
        
        i += 1
    
    # Объединяем результат
    result = ''.join(simplified_parts)
    
    # Очистка от артефактов
    result = re.sub(r'\.\s*\.', '.', result)  # " . ." → "."
    result = re.sub(r'\.\s+\.', '. ', result)  # ". ." → ". "
    result = re.sub(r'\s+', ' ', result)  # Множественные пробелы → один
    result = re.sub(r'\s+([.!?])', r'\1', result)  # Пробелы перед знаками
    result = re.sub(r'([.!?])\s*\.', r'\1', result)  # Точки после точек
    
    # Исправляем опечатки
    result = fix_spelling_text(result)
    
    # Финальная очистка
    result = result.strip()
    
    return result

def summarize_text_with_ai(text: str) -> str:
    """Суммаризация через rut5_base_sum_gazeta."""
    tokenizer, model = get_model_and_tokenizer(SUMMARIZATION_MODEL_NAME)
    
    inputs = tokenizer(
        [text],
        max_length=1000,
        add_special_tokens=True,
        padding="max_length",
        truncation=True,
        return_tensors="pt"
    )

    with torch.no_grad():
        output_ids = model.generate(
            input_ids=inputs["input_ids"],
            no_repeat_ngram_size=4,
            num_beams=4,
            max_length=200
        )[0]

    return tokenizer.decode(output_ids, skip_special_tokens=True)


def get_detailed_statistics(original_text: str, processed_text: str) -> Dict:
    """Возвращает детальную статистику в формате JSON для графиков."""
    
    def analyze_text(text: str) -> Dict:
        words = re.findall(r'\b[а-яА-ЯёЁa-zA-Z]+\b', text.lower())
        sentences = re.split(r'[.!?]+', text)
        sentences = [s.strip() for s in sentences if s.strip()]
        
        word_lengths = [len(word) for word in words]
        length_distribution = Counter(word_lengths)
        
        word_freq = Counter(words)
        top_words = dict(word_freq.most_common(10))
        
        sentence_lengths = [len(re.findall(r'\b[а-яА-ЯёЁa-zA-Z]+\b', s)) for s in sentences if s.strip()]
        
        return {
            "word_count": len(words),
            "sentence_count": len(sentences) if sentences else 1,
            "character_count": len(text),
            "character_count_no_spaces": len(text.replace(" ", "")),
            "paragraph_count": len([p for p in text.split("\n\n") if p.strip()]),
            "average_word_length": sum(word_lengths) / len(word_lengths) if word_lengths else 0,
            "average_sentence_length": sum(sentence_lengths) / len(sentence_lengths) if sentence_lengths else 0,
            "word_length_distribution": {str(k): v for k, v in sorted(length_distribution.items())},
            "top_words": top_words,
            "sentence_length_distribution": {
                "short": len([l for l in sentence_lengths if l < 10]),
                "medium": len([l for l in sentence_lengths if 10 <= l < 20]),
                "long": len([l for l in sentence_lengths if l >= 20]),
            },
            "readability": {
                "flesch_reading_ease": textstat.flesch_reading_ease(text) if text else 0,
                "automated_readability_index": textstat.automated_readability_index(text) if text else 0,
            }
        }
    
    original_stats = analyze_text(original_text)
    processed_stats = analyze_text(processed_text)
    
    changes = {
        "word_count_change": processed_stats["word_count"] - original_stats["word_count"],
        "word_count_change_percent": ((processed_stats["word_count"] - original_stats["word_count"]) / original_stats["word_count"] * 100) if original_stats["word_count"] > 0 else 0,
        "sentence_count_change": processed_stats["sentence_count"] - original_stats["sentence_count"],
        "character_count_change": processed_stats["character_count"] - original_stats["character_count"],
    }
    
    return {
        "original": original_stats,
        "processed": processed_stats,
        "changes": changes
    }

def get_statistics_info(text: str) -> str:
    """Сбор статистики (старая функция для обратной совместимости)."""
    word_count = len(text.split())
    sentence_count = len(re.split(r'[.!?]+', text)) - 1
    if sentence_count < 1: sentence_count = 1
    
    return (
        f"\n\n--- Статистика ---\n"
        f"Количество слов: {word_count}\n"
        f"Количество предложений: ~{sentence_count}\n"
    )

def process_text_logic(text: str, settings: ProcessingSettings) -> tuple[str, Optional[Dict]]:
    """
    Обрабатывает текст и возвращает результат + статистику (если включена).
    
    Args:
        text: Исходный текст для обработки
        settings: Настройки обработки
        
    Returns:
        Кортеж из обработанного текста и статистики (если включена, иначе None)
    """
    result = text
    statistics = None

    if settings.fix:
        result = fix_spelling_text(result)

    if settings.minimize:
        result = minimize_text_with_ai(result)
        result = fix_spelling_text(result)

    if settings.summarization:
        result = summarize_text_with_ai(result)
        result = fix_spelling_text(result)

    if settings.statistics:
        statistics = get_detailed_statistics(text, result)

    return result, statistics
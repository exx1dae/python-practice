"""Pydantic схемы для ProcessedRequest."""
from pydantic import BaseModel
from typing import Optional, Dict, Any
from datetime import datetime
from entities.statistics.schema import TextStatistics

class ProcessingSettings(BaseModel):
    """Настройки обработки текста."""
    summarization: bool = False
    statistics: bool = False
    fix: bool = False
    minimize: bool = False

class TextRequest(BaseModel):
    """Запрос на обработку текста."""
    text: str
    settings: ProcessingSettings

class TextResponse(BaseModel):
    """Ответ с обработанным текстом."""
    id: int
    original_text: str
    processed_text: str
    used_settings: Optional[dict] = None
    created_at: datetime
    source_type: str = "text"
    statistics: Optional[TextStatistics] = None
    
    class Config:
        from_attributes = True
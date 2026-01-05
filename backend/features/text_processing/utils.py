"""Утилиты для обработки файлов."""
import io
from fastapi import UploadFile
from pypdf import PdfReader
from docx import Document

async def extract_text_from_file(file: UploadFile) -> str:
    """Извлекает текст из файла (txt, pdf, docx)."""
    content = await file.read()
    filename = file.filename.lower() if file.filename else ""
    
    if filename.endswith('.txt'):
        return content.decode('utf-8')
        
    elif filename.endswith('.pdf'):
        pdf = PdfReader(io.BytesIO(content))
        text = ""
        for page in pdf.pages:
            text += page.extract_text() or ""
        return text
        
    elif filename.endswith('.docx'):
        doc = Document(io.BytesIO(content))
        return "\n".join([paragraph.text for paragraph in doc.paragraphs])
        
    return ""
"""Роуты для обработки текста."""
from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from pydantic import ValidationError
from sqlalchemy.orm import Session

from shared.database.connection import get_db
from entities.processed_request.model import ProcessedRequest
from entities.processed_request.schema import ProcessingSettings, TextResponse
from features.text_processing.service import process_text_logic
from features.text_processing.utils import extract_text_from_file

router = APIRouter(prefix="/api", tags=["text-processing"])

@router.post("/process", response_model=TextResponse)
async def process_text(
    text: str | None = Form(None),
    file: UploadFile | None = File(None),
    settings: str = Form(...),
    db: Session = Depends(get_db)
):
    """Обработка текста или файла."""
    try:
        settings_model = ProcessingSettings.model_validate_json(settings)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=e.errors())

    input_text = text
    if file:
        try:
            input_text = await extract_text_from_file(file)
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Ошибка чтения файла: {str(e)}")
            
    if not input_text:
        raise HTTPException(status_code=400, detail="Необходимо предоставить текст или файл")

    source_type = "file" if file else "text"
    processed_content, statistics = process_text_logic(input_text, settings_model)
    
    db_record = ProcessedRequest(
        original_text=input_text,
        processed_text=processed_content,
        used_settings=settings_model.model_dump(),
        source_type=source_type
    )

    db.add(db_record)
    db.commit()
    db.refresh(db_record)

    return {
        "id": db_record.id,
        "original_text": db_record.original_text,
        "processed_text": db_record.processed_text,
        "used_settings": db_record.used_settings,
        "created_at": db_record.created_at,
        "source_type": db_record.source_type,
        "statistics": statistics
    }
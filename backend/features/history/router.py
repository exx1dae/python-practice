"""Роуты для истории обработок."""
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from shared.database.connection import get_db
from entities.processed_request.model import ProcessedRequest
from entities.processed_request.schema import TextResponse

router = APIRouter(prefix="/api", tags=["history"])

@router.get("/history", response_model=List[TextResponse])
def get_history(
    skip: int = 0,
    limit: int = 10,
    db: Session = Depends(get_db)
):
    """Получить историю обработок."""
    history = (
        db.query(ProcessedRequest)
        .order_by(ProcessedRequest.id.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )
    return history
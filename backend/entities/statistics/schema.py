"""Pydantic схемы для статистики."""
from pydantic import BaseModel
from typing import Dict, Any

class TextStatistics(BaseModel):
    """Детальная статистика текста."""
    original: Dict[str, Any]
    processed: Dict[str, Any]
    changes: Dict[str, Any]
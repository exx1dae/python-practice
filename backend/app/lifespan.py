"""События жизненного цикла приложения."""
from contextlib import asynccontextmanager
from shared.database.base import Base
from shared.database.connection import engine

@asynccontextmanager
async def lifespan(app):
    """Управление жизненным циклом приложения."""
    Base.metadata.create_all(bind=engine)
    
    yield
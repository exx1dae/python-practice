"""Конфигурация приложения."""
from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str = "sqlite:///./text_app.db"
    cors_origins: list[str] = ["*"]
    api_prefix: str = "/api"
    
    class Config:
        env_file = ".env"

settings = Settings()
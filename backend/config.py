from pydantic_settings import BaseSettings
from typing import Optional
import os

class Settings(BaseSettings):
    openai_api_key: str = ""
    database_url: str = "sqlite:///./code_reviews.db"
    secret_key: str = "your-secret-key-here"
    debug: bool = True
    
    class Config:
        env_file = ".env"
        case_sensitive = False

# Load settings
settings = Settings()

# Override with environment variables if they exist
settings.openai_api_key = os.getenv("OPENAI_API_KEY", settings.openai_api_key)
settings.database_url = os.getenv("DATABASE_URL", settings.database_url)
settings.secret_key = os.getenv("SECRET_KEY", settings.secret_key)
settings.debug = os.getenv("DEBUG", "True").lower() == "true"

from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str

    ddb_endpoint_url: str | None = None
    aws_region: str = "us-east-1"

    jwt_secret: str
    jwt_access_minutes: int = 30
    refresh_days: int = 7

    hf_api_key: str | None = None

    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()
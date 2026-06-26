import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql+psycopg2://flask_api:flask_api@127.0.0.1:5432/flask_api",
)

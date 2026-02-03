import os
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://demo:demo@localhost:5433/plans")
KAFKA_BROKER = os.getenv("KAFKA_BROKER", "localhost:9092")
PORT = int(os.getenv("PORT", "8001"))

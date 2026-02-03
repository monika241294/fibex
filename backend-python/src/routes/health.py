from fastapi import APIRouter
from ..db import db

router = APIRouter()


@router.get("")
async def health_check():
    db_status = "connected" if db.test_connection() else "disconnected"
    return {
        "status": "ok",
        "database": db_status
    }

from pydantic import BaseModel
from typing import Optional
import json


class PlanResponse(BaseModel):
    id: int
    name: str
    speedMbps: int
    priceCents: int
    description: Optional[str] = None
    features: list[str] = []
    isActive: bool


def to_api_response(row: dict) -> dict:
    """Convert database row to API response format (camelCase)"""
    features = row.get("features", [])
    if isinstance(features, str):
        features = json.loads(features)
    
    return {
        "id": row["id"],
        "name": row["name"],
        "speedMbps": row["speed_mbps"],
        "priceCents": row["price_cents"],
        "description": row.get("description"),
        "features": features,
        "isActive": row.get("is_active", True)
    }

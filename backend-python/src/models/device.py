from pydantic import BaseModel
from typing import Optional
import json


class DeviceResponse(BaseModel):
    id: int
    name: str
    type: str
    price: float
    description: Optional[str] = None
    specs: dict = {}
    imageUrl: Optional[str] = None
    isActive: bool


def to_device_api_response(row: dict) -> dict:
    """Convert database row to API response format (camelCase)"""
    specs = row.get("specs", {})
    if isinstance(specs, str):
        specs = json.loads(specs)
    
    return {
        "id": row["id"],
        "name": row["name"],
        "type": row["type"],
        "price": float(row["price"]),
        "description": row.get("description"),
        "specs": specs,
        "imageUrl": row.get("image_url"),
        "isActive": row.get("is_active", True)
    }

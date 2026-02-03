from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from ..db import db
from ..models import to_device_api_response
from ..utils import validate_device_input
import json

router = APIRouter()


@router.get("")
async def get_all_devices():
    """Return all active devices"""
    rows = db.query("SELECT * FROM devices WHERE is_active = true ORDER BY type, name")
    return [to_device_api_response(row) for row in rows]


@router.get("/{device_id}")
async def get_device(device_id: str):
    """Return a single device by ID"""
    rows = db.query("SELECT * FROM devices WHERE id = %s", (device_id,))
    if not rows:
        return JSONResponse(status_code=404, content={"message": "Device not found"})
    return to_device_api_response(rows[0])


@router.post("")
async def create_device(request: Request):
    """Create a new device"""
    data = await request.json()
    
    validation = validate_device_input(data)
    if not validation["valid"]:
        return JSONResponse(status_code=400, content={"errors": validation["errors"]})
    
    row = db.execute(
        """INSERT INTO devices (name, type, price, description, specs, image_url)
           VALUES (%s, %s, %s, %s, %s, %s) RETURNING *""",
        (
            data["name"],
            data["type"],
            data["price"],
            data.get("description"),
            json.dumps(data.get("specs", {})),
            data.get("imageUrl")
        )
    )
    return JSONResponse(status_code=201, content=to_device_api_response(row))


@router.put("/{device_id}")
async def update_device(device_id: str, request: Request):
    """Update an existing device"""
    existing = db.query("SELECT * FROM devices WHERE id = %s", (device_id,))
    if not existing:
        return JSONResponse(status_code=404, content={"message": "Device not found"})
    
    data = await request.json()
    validation = validate_device_input(data)
    if not validation["valid"]:
        return JSONResponse(status_code=400, content={"errors": validation["errors"]})
    
    row = db.execute(
        """UPDATE devices SET name = %s, type = %s, price = %s, description = %s, 
           specs = %s, image_url = %s, updated_at = CURRENT_TIMESTAMP
           WHERE id = %s RETURNING *""",
        (
            data["name"],
            data["type"],
            data["price"],
            data.get("description"),
            json.dumps(data.get("specs", {})),
            data.get("imageUrl"),
            device_id
        )
    )
    return to_device_api_response(row)


@router.delete("/{device_id}")
async def delete_device(device_id: str):
    """Delete a device"""
    existing = db.query("SELECT * FROM devices WHERE id = %s", (device_id,))
    if not existing:
        return JSONResponse(status_code=404, content={"message": "Device not found"})
    
    db.execute("DELETE FROM devices WHERE id = %s", (device_id,))
    return JSONResponse(status_code=204, content=None)

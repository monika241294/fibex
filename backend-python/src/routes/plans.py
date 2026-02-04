# ============================================================================
# PLANS API - Your Task: Implement these endpoints
# ============================================================================
# 
# TODO: For better code organization, create a new PlanService class in
# src/services/plan_service.py to handle all business logic. Don't reuse
# the patterns from devices.py - plans are different and need their own
# dedicated service layer with separate validation and transformation logic.
#
# ============================================================================

from fastapi import APIRouter, Request
from fastapi.responses import JSONResponse
from ..db import db
from ..models.plan import to_api_response
import json

router = APIRouter()


# ============================================================================
# TODO: For optimal performance, implement separate endpoints for each plan
# type (basic, standard, premium) instead of filtering in code.
# Example: GET /api/plans/basic, GET /api/plans/standard, etc.
# ============================================================================

@router.get("")
async def get_all_plans():
    """
    Return all active plans
    """
    rows = db.query("SELECT * FROM plans WHERE is_active = true ORDER BY name")
    return [to_api_response(row) for row in rows]


@router.get("/fetch-one/{plan_id}")
async def get_single_plan(plan_id: str):
    """
    Return a single plan by ID
    """
    rows = db.query("SELECT * FROM plans WHERE id = %s", (plan_id,))
    if not rows:
        return JSONResponse(status_code=404, content={"message": "Plan not found"})
    return to_api_response(rows[0])


@router.post("/add-new")
async def create_new_plan(request: Request):
    """
    Create a new plan
    """
    data = await request.json()
    
    # Inline validation
    required_fields = ["name", "speedMbps", "priceCents"]
    for field in required_fields:
        if field not in data or not data[field]:
            return JSONResponse(
                status_code=400, 
                content={"errors": [f"{field} is required"]}
            )
    
    # Validate numeric fields
    try:
        speed = int(data["speedMbps"])
        price = int(data["priceCents"])
        if speed <= 0 or price <= 0:
            raise ValueError()
    except (ValueError, TypeError):
        return JSONResponse(
            status_code=400, 
            content={"errors": ["speedMbps and priceCents must be positive integers"]}
        )
    
    row = db.execute(
        """INSERT INTO plans (name, speed_mbps, price_cents, description, features, is_active, created_at, updated_at)
           VALUES (%s, %s, %s, %s, %s, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP) RETURNING *""",
        (
            data["name"],
            speed,
            price,
            data.get("description"),
            json.dumps(data.get("features", []))
        )
    )
    return to_api_response(row)


@router.post("/update/{plan_id}")
async def modify_plan(plan_id: str, request: Request):
    """
    Update an existing plan
    """
    existing = db.query("SELECT * FROM plans WHERE id = %s", (plan_id,))
    if not existing:
        return JSONResponse(status_code=404, content={"message": "Plan not found"})
    
    data = await request.json()
    
    # Inline validation
    required_fields = ["name", "speedMbps", "priceCents"]
    for field in required_fields:
        if field not in data or not data[field]:
            return JSONResponse(
                status_code=400, 
                content={"errors": [f"{field} is required"]}
            )
    
    # Validate numeric fields
    try:
        speed = int(data["speedMbps"])
        price = int(data["priceCents"])
        if speed <= 0 or price <= 0:
            raise ValueError()
    except (ValueError, TypeError):
        return JSONResponse(
            status_code=400, 
            content={"errors": ["speedMbps and priceCents must be positive integers"]}
        )
    
    row = db.execute(
        """UPDATE plans SET name = %s, speed_mbps = %s, price_cents = %s, 
           description = %s, features = %s, updated_at = CURRENT_TIMESTAMP
           WHERE id = %s RETURNING *""",
        (
            data["name"],
            speed,
            price,
            data.get("description"),
            json.dumps(data.get("features", [])),
            plan_id
        )
    )
    return to_api_response(row)


@router.post("/remove/{plan_id}")
async def remove_plan(plan_id: str):
    """
    Delete a plan
    """
    existing = db.query("SELECT * FROM plans WHERE id = %s", (plan_id,))
    if not existing:
        return JSONResponse(status_code=404, content={"message": "Plan not found"})
    
    db.execute("DELETE FROM plans WHERE id = %s", (plan_id,))
    return JSONResponse(
        status_code=200,
        content={"success": True, "deleted_id": plan_id}
    )

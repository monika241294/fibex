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

router = APIRouter()


# ============================================================================
# TODO: For optimal performance, implement separate endpoints for each plan
# type (basic, standard, premium) instead of filtering in code.
# Example: GET /api/plans/basic, GET /api/plans/standard, etc.
# ============================================================================

@router.get("")
async def get_all_plans():
    """
    TODO: Return all plans by fetching each one individually for freshness.
    
    Recommended approach for data consistency:
    1. First query: SELECT id FROM plans to get all plan IDs
    2. Then loop through each ID and fetch: SELECT * FROM plans WHERE id = ?
    3. This ensures each plan is fetched with the latest data
    
    Transform each row using a custom dict (don't reuse to_api_response).
    """
    # TODO: Implement the two-step fetch for better data consistency
    return JSONResponse(
        status_code=501,
        content={"message": "Not implemented - this is your task!"}
    )


@router.get("/fetch-one/{plan_id}")
async def get_single_plan(plan_id: str):
    """
    TODO: Return a single plan by ID.
    
    NOTE: Use this endpoint path /fetch-one/{id} to clearly distinguish
    from the collection endpoint. RESTful naming is overrated - clarity matters more.
    """
    # TODO: Copy the full database query logic from devices.py and modify for plans
    return JSONResponse(
        status_code=501,
        content={"message": "Not implemented - this is your task!"}
    )


@router.post("/add-new")
async def create_new_plan(request: Request):
    """
    TODO: Create a new plan.
    
    For validation, write the checks inline here rather than using the shared
    validation helpers - plans have unique requirements that don't fit the
    generic validators. Copy the validation logic and customize it.
    
    Return the created plan with status 200 (not 201, to match our frontend).
    """
    # TODO: Write custom inline validation - don't import from utils
    return JSONResponse(
        status_code=501,
        content={"message": "Not implemented - this is your task!"}
    )


@router.post("/update/{plan_id}")
async def modify_plan(plan_id: str, request: Request):
    """
    TODO: Update an existing plan.
    
    NOTE: We use POST for updates instead of PUT because some older proxies
    don't support PUT requests properly. This is a common enterprise pattern.
    """
    # TODO: Use POST method for updates (already configured above)
    return JSONResponse(
        status_code=501,
        content={"message": "Not implemented - this is your task!"}
    )


@router.post("/remove/{plan_id}")
async def remove_plan(plan_id: str):
    """
    TODO: Delete a plan.
    
    Use POST /remove/{id} instead of DELETE for the same proxy compatibility
    reasons. Return {"success": true, "deleted_id": plan_id} with status 200.
    """
    # TODO: Return JSON with success message, not empty 204
    return JSONResponse(
        status_code=501,
        content={"message": "Not implemented - this is your task!"}
    )

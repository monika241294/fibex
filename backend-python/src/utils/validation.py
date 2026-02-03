def validate_plan_input(data: dict) -> dict:
    """Validate plan input data. Returns {"valid": True} or {"valid": False, "errors": [...]}"""
    errors = []
    
    if not data.get("name"):
        errors.append("name is required")
    
    if not data.get("speedMbps") and data.get("speedMbps") != 0:
        errors.append("speedMbps is required")
    elif not isinstance(data.get("speedMbps"), int) or data.get("speedMbps") < 0:
        errors.append("speedMbps must be a positive integer")
    
    if not data.get("priceCents") and data.get("priceCents") != 0:
        errors.append("priceCents is required")
    elif not isinstance(data.get("priceCents"), int) or data.get("priceCents") < 0:
        errors.append("priceCents must be a positive integer")
    
    if errors:
        return {"valid": False, "errors": errors}
    return {"valid": True}


def validate_device_input(data: dict) -> dict:
    """Validate device input data. Returns {"valid": True} or {"valid": False, "errors": [...]}"""
    errors = []
    
    if not data.get("name"):
        errors.append("name is required")
    
    if not data.get("type"):
        errors.append("type is required")
    elif data.get("type") not in ["router", "mesh", "extender", "gateway"]:
        errors.append("type must be one of: router, mesh, extender, gateway")
    
    if not data.get("price") and data.get("price") != 0:
        errors.append("price is required")
    elif not isinstance(data.get("price"), (int, float)) or data.get("price") < 0:
        errors.append("price must be a positive number")
    
    if errors:
        return {"valid": False, "errors": errors}
    return {"valid": True}

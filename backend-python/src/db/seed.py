import json
from .connection import Database

def seed_database():
    db = Database()
    
    # Check if plans exist
    existing_plans = db.query("SELECT COUNT(*) as count FROM plans")
    if existing_plans[0]["count"] == 0:
        plans = [
            ("Basic Fiber", 100, 4999, "Perfect for browsing and streaming", ["100 Mbps download", "Unlimited data", "Free installation"]),
            ("Standard Fiber", 300, 7999, "Great for families and remote work", ["300 Mbps download", "Unlimited data", "Free router", "Priority support"]),
            ("Premium Fiber", 1000, 11999, "Ultimate speed for power users", ["1 Gbps download", "Unlimited data", "Premium router", "24/7 priority support", "Static IP"]),
        ]
        for name, speed, price, desc, features in plans:
            db.execute(
                "INSERT INTO plans (name, speed_mbps, price_cents, description, features) VALUES (%s, %s, %s, %s, %s)",
                (name, speed, price, desc, json.dumps(features))
            )
        print("✓ Plans seeded")
    
    # Check if devices exist
    existing_devices = db.query("SELECT COUNT(*) as count FROM devices")
    if existing_devices[0]["count"] == 0:
        devices = [
            ("FiberBox Pro", "router", 149.99, "High-performance WiFi 6 router", {"wifi": "WiFi 6", "ports": "4x Gigabit", "coverage": "3000 sq ft"}),
            ("MeshNode X3", "mesh", 299.99, "Whole-home mesh system (3-pack)", {"wifi": "WiFi 6", "coverage": "6000 sq ft", "units": 3}),
            ("SignalBoost+", "extender", 79.99, "WiFi range extender", {"wifi": "WiFi 5", "coverage": "1500 sq ft", "ports": "1x Gigabit"}),
            ("GigaGate Hub", "gateway", 199.99, "All-in-one modem and router", {"wifi": "WiFi 6", "ports": "4x Gigabit", "voip": True}),
        ]
        for name, type_, price, desc, specs in devices:
            db.execute(
                "INSERT INTO devices (name, type, price, description, specs) VALUES (%s, %s, %s, %s, %s)",
                (name, type_, price, desc, json.dumps(specs))
            )
        print("✓ Devices seeded")
    
    db.close()

import os
from .connection import Database

def run_migrations():
    db = Database()
    migrations_dir = os.path.join(os.path.dirname(__file__), "migrations")
    
    for filename in sorted(os.listdir(migrations_dir)):
        if filename.endswith(".sql"):
            filepath = os.path.join(migrations_dir, filename)
            with open(filepath, "r") as f:
                sql = f.read()
            try:
                db.execute(sql)
                print(f"✓ Migration {filename} applied")
            except Exception as e:
                if "42P07" in str(e):  # Table already exists
                    print(f"✓ Migration {filename} already applied")
                else:
                    print(f"✗ Migration {filename} failed: {e}")
    
    db.close()

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .db.migrate import run_migrations
from .db.seed import seed_database
from .routes import health_router, plans_router, devices_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("Running migrations...")
    run_migrations()
    print("Seeding database...")
    seed_database()
    yield
    # Shutdown
    print("Shutting down...")


app = FastAPI(
    title="TFiber-X API",
    description="Fiber internet plan management API",
    version="1.0.0",
    docs_url="/api/docs",
    lifespan=lifespan
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3030", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(health_router, prefix="/api/health", tags=["Health"])
app.include_router(plans_router, prefix="/api/plans", tags=["Plans"])
app.include_router(devices_router, prefix="/api/devices", tags=["Devices"])


@app.get("/")
async def root():
    return {"message": "TFiber-X API", "docs": "/api/docs"}

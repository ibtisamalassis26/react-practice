from fastapi import FastAPI, HTTPException, Query, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
from sqlalchemy import create_engine, MetaData, Table, Column, Integer, String, select, insert, update, delete

# ----------------------------------------------------
# 1. POSTGRESQL & SQLALCHEMY CORE CONFIGURATION
# ----------------------------------------------------
DATABASE_URL = "postgresql://postgres:123456@localhost:5433/bus_db"

engine = create_engine(DATABASE_URL)
metadata = MetaData()

# Define Table Schema using SQLAlchemy Core
buses_table = Table(
    "buses",
    metadata,
    Column("id", Integer, primary_key=True, autoincrement=True),
    Column("routeNumber", String, nullable=False),
    Column("destination", String, nullable=False),
    Column("eta", Integer, nullable=False),
    Column("status", String, default="On Time")
)

# Create table in PostgreSQL database if it does not exist
metadata.create_all(engine)

# Database connection dependency generator
def get_db():
    connection = engine.connect()
    try:
        yield connection
    finally:
        connection.close()

# ----------------------------------------------------
# 2. FASTAPI APP & CORS SETUP (Level 5)
# ----------------------------------------------------
app = FastAPI(title="Bus Route & Schedule API (PostgreSQL Core)")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------------------------------------
# 3. PYDANTIC SCHEMAS (Validation - Level 3 & 6)
# ----------------------------------------------------
class BusRouteCreate(BaseModel):
    routeNumber: str
    destination: str
    eta: int
    status: str = "On Time"

class BusRouteResponse(BusRouteCreate):
    id: int

# Seed initial data if the PostgreSQL table is empty
@app.on_event("startup")
def seed_database():
    with engine.connect() as conn:
        query = select(buses_table)
        result = conn.execute(query).fetchall()
        if len(result) == 0:
            stmt = insert(buses_table).values([
                {"routeNumber": "101", "destination": "Downtown Central Terminal", "eta": 5, "status": "On Time"},
                {"routeNumber": "202", "destination": "University Campus Express", "eta": 12, "status": "Delayed"},
                {"routeNumber": "305", "destination": "Airport Shuttles & North Hub", "eta": 18, "status": "On Time"}
            ])
            conn.execute(stmt)
            conn.commit()

# ----------------------------------------------------
# 4. API ENDPOINTS (SQLAlchemy Core CRUD - Level 2)
# ----------------------------------------------------
@app.get("/")
def home():
    return {"message": "Welcome to the Bus Route & Schedule API"}

# GET /buses (Read all + Search query filtering)
@app.get("/buses", response_model=List[BusRouteResponse])
def get_buses(search: Optional[str] = Query(None), conn=Depends(get_db)):
    stmt = select(buses_table)
    if search:
        search_filter = f"%{search}%"
        stmt = stmt.where(
            (buses_table.c.routeNumber.ilike(search_filter)) |
            (buses_table.c.destination.ilike(search_filter))
        )
    result = conn.execute(stmt).mappings().all()
    return result

# GET /buses/{bus_id} (Read specific)
@app.get("/buses/{bus_id}", response_model=BusRouteResponse)
def get_bus(bus_id: int, conn=Depends(get_db)):
    stmt = select(buses_table).where(buses_table.c.id == bus_id)
    result = conn.execute(stmt).mappings().first()
    if not result:
        raise HTTPException(status_code=404, detail="Bus route not found")
    return result

# POST /buses (Create)
@app.post("/buses", response_model=BusRouteResponse, status_code=201)
def create_bus(bus: BusRouteCreate, conn=Depends(get_db)):
    stmt = insert(buses_table).values(
        routeNumber=bus.routeNumber,
        destination=bus.destination,
        eta=bus.eta,
        status=bus.status
    ).returning(buses_table)
    
    result = conn.execute(stmt).mappings().first()
    conn.commit()
    return result

# PUT /buses/{bus_id} (Update)
@app.put("/buses/{bus_id}", response_model=BusRouteResponse)
def update_bus(bus_id: int, updated_bus: BusRouteCreate, conn=Depends(get_db)):
    stmt = update(buses_table).where(buses_table.c.id == bus_id).values(
        routeNumber=updated_bus.routeNumber,
        destination=updated_bus.destination,
        eta=updated_bus.eta,
        status=updated_bus.status
    ).returning(buses_table)
    
    result = conn.execute(stmt).mappings().first()
    if not result:
        raise HTTPException(status_code=404, detail="Bus route not found")
    conn.commit()
    return result

# DELETE /buses/{bus_id} (Delete)
@app.delete("/buses/{bus_id}")
def delete_bus(bus_id: int, conn=Depends(get_db)):
    stmt = delete(buses_table).where(buses_table.c.id == bus_id).returning(buses_table.c.id)
    result = conn.execute(stmt).first()
    if not result:
        raise HTTPException(status_code=404, detail="Bus route not found")
    conn.commit()
    return {"message": "Bus route deleted successfully", "id": bus_id}
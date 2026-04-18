from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app.models import Village
from sqlalchemy import func
router = APIRouter()

# DB dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# response format
def format_response(data):
    return {
        "success": True,
        "count": len(data),
        "data": data,
        "meta": {
            "requestId": "req_123",
            "responseTime": 10
        }
    }

# STATES
@router.get("/states")
def get_states(db: Session = Depends(get_db)):
    states = db.query(Village.state).distinct().all()
    return format_response([s[0] for s in states])

# DISTRICTS
@router.get("/districts/{state}")
def get_districts(state: str, db: Session = Depends(get_db)):
    districts = db.query(Village.district).filter(
        func.lower(Village.state) == state.lower()
    ).distinct().all()

    return format_response([d[0] for d in districts])

# SUBDISTRICTS
@router.get("/subdistricts/{district}")
def get_subdistricts(district: str, db: Session = Depends(get_db)):
    subs = db.query(Village.sub_district).filter(
        func.lower(Village.district) == district.lower()
    ).distinct().all()

    return format_response([s[0] for s in subs])

# VILLAGES
@router.get("/villages/{subdistrict}")
def get_villages(subdistrict: str, db: Session = Depends(get_db)):
    villages = db.query(Village.name).filter(
        func.lower(Village.sub_district) == subdistrict.lower()
    ).distinct().all()

    return format_response([v[0] for v in villages])
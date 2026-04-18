from fastapi import APIRouter

router = APIRouter()

@router.get("/admin/users")
def get_users():
    return {"users": []}

@router.get("/admin/logs")
def get_logs():
    return {"logs": []}
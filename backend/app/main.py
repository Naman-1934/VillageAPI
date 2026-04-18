from fastapi import FastAPI
from app.routes import villages
from fastapi.middleware.cors import CORSMiddleware 

app = FastAPI()

app.include_router(villages.router, prefix="/v1")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# routes
app.include_router(villages.router, prefix="/v1")

@app.get("/")
def root():
    return {"message": "Village API Running"}
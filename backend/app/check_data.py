from app.database import SessionLocal
from app.models import Village

db = SessionLocal()

count = db.query(Village).count()
print("Total records:", count)

db.close()
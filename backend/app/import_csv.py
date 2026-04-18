import pandas as pd
from app.database import SessionLocal
from app.models import Village

df = pd.read_csv("C:/Users/naman/Blue Stock Internship/Phase 2/app/backend/app/cleaned_data.csv")

db = SessionLocal()

for _, row in df.iterrows():
    v = Village(
        state=row["state"],
        district=row["district"],
        sub_district=row["sub_district"],
        name=row["area"],
        code=str(row["code"])
    )
    db.add(v)

db.commit()
db.close()

print(" Data inserted successfully")
from sqlalchemy import Column, Integer, String
from app.database import Base

class Village(Base):
    __tablename__ = "villages"

    id = Column(Integer, primary_key=True, index=True)
    state = Column(String)
    district = Column(String)
    sub_district = Column(String)
    name = Column(String)   # area → village name
    code = Column(String)
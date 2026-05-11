from sqlalchemy import Column, Integer, String, Text
from backend.database import Base


class Hotel(Base):

    __tablename__ = "hotels"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String)

    location = Column(String)

    price = Column(Integer)


class HotelCreate:

    def __init__(self, name, location, price):

        self.name = name
        self.location = location
        self.price = price


class AIHistory(Base):

    __tablename__ = "ai_history"

    id = Column(Integer, primary_key=True, index=True)

    query = Column(Text)

    budget = Column(String)

    response = Column(Text)
from fastapi import FastAPI

from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel

from backend.database import (
    SessionLocal,
    engine,
    Base
)

from backend.models import Hotel

from backend.ai_service import (
    get_ai_recommendation
)



# =========================  
# DATABASE  
# =========================  

Base.metadata.create_all(bind=engine)



# =========================  
# FASTAPI APP  
# =========================  

app = FastAPI()



# =========================  
# CORS  
# =========================  

app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)



# =========================  
# REQUEST MODELS  
# =========================  

class HotelRequest(BaseModel):

    name: str

    location: str

    price: int




class AIRequest(BaseModel):

    query: str

    budget: str




# =========================  
# GET HOTELS  
# =========================  

@app.get("/hotels")

def get_hotels():

    db = SessionLocal()

    hotels = db.query(Hotel).all()

    return hotels




# =========================  
# ADD HOTEL  
# =========================  

@app.post("/hotels")

def add_hotel(hotel: HotelRequest):

    db = SessionLocal()



    new_hotel = Hotel(

        name=hotel.name,

        location=hotel.location,

        price=hotel.price
    )



    db.add(new_hotel)

    db.commit()

    db.refresh(new_hotel)



    return {

        "message": "Hotel added successfully",

        "hotel": new_hotel
    }




# =========================  
# DELETE HOTEL  
# =========================  

@app.delete("/hotels/{hotel_id}")

def delete_hotel(hotel_id: int):

    db = SessionLocal()



    hotel = db.query(Hotel).filter(

        Hotel.id == hotel_id

    ).first()



    if hotel:

        db.delete(hotel)

        db.commit()



        return {

            "message": "Hotel deleted successfully"
        }



    return {

        "message": "Hotel not found"
    }




# =========================  
# EDIT HOTEL  
# =========================  

@app.put("/hotels/{hotel_id}")

def edit_hotel(

    hotel_id: int,

    hotel: HotelRequest
):

    db = SessionLocal()



    existing_hotel = db.query(Hotel).filter(

        Hotel.id == hotel_id

    ).first()



    if existing_hotel:

        existing_hotel.name = hotel.name

        existing_hotel.location = hotel.location

        existing_hotel.price = hotel.price



        db.commit()



        return {

            "message": "Hotel updated successfully"
        }



    return {

        "message": "Hotel not found"
    }




# =========================  
# AI RECOMMENDATION  
# =========================  

@app.post("/ai-recommendation")

def ai_recommendation(data: AIRequest):

    full_query = f"""

Travel Query:
{data.query}

Budget:
₹{data.budget}

Generate:

1. Trip Title

2. Day Wise Itinerary

3. Budget Breakdown

4. Best Tourist Places

5. Recommended Hotels

6. Food Suggestions

7. Travel Tips

Use:
- Proper headings
- Bullet points
- Clean formatting
- Beginner friendly language

"""



    recommendation = get_ai_recommendation(

        full_query
    )



    return {

        "recommendation": recommendation
    }
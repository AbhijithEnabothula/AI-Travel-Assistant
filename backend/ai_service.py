from groq import Groq
from dotenv import load_dotenv
import os

load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)

def get_ai_recommendation(user_query):

    try:

        prompt = f"""
Generate a CLEAN and PROFESSIONAL travel itinerary.

USER REQUEST:
{user_query}

STRICT RULES:

1. Use ONLY these section headings:

Trip Title
Day Wise Itinerary
Budget Breakdown
Best Tourist Places
Budget Hotels
Premium Hotels
Travel Tips

2. Every point MUST be in a NEW LINE.

3. Use "-" for all bullet points.

4. Never use:
#, *, emojis, markdown, numbering like 1. 2. 3.

5. Keep all sections separate.

6. Hotel section rules:

Budget Hotels
- Must contain hotel names with approximate price per night.

Example:
- Hotel City Palace - ₹1200 per night
- Hotel Blue Star - ₹1800 per night

Premium Hotels
- Must contain luxury hotel names with approximate price per night.

Example:
- Taj Palace - ₹6000 per night
- The Oberoi - ₹8500 per night

7. Travel Tips rules:

- Give FULL meaningful travel tips.
- Minimum 5 detailed tips.
- Never give one-word tips.
- Each tip should be a complete sentence.

GOOD examples:
- Carry sunscreen and a water bottle during daytime travel.
- Use local transport like metro or buses to save money.
- Respect local traditions and dress modestly at religious places.

BAD examples:
- Try
- Food
- Hydrated

8. Day Wise Itinerary rules:

- Each day must contain 2 to 4 detailed activities.
- Each activity must be on a new line.

Example:

Day 1: Arrival
- Visit Gateway of India
- Explore local street markets
- Enjoy local food at nearby restaurants

9. Budget Breakdown rules:

- Mention approximate costs clearly.

Example:
- Hotel: ₹8000
- Food: ₹4000
- Transport: ₹3000

10. Best Tourist Places rules:

- Mention famous tourist places in bullet points.

IMPORTANT:

- Output must be extremely clean and readable.
- Do not merge sections together.
- Do not write random text between sections.
- Keep proper spacing between all sections.
- Do not use markdown symbols.
- Do not use stars or hashtags.
"""

        response = client.chat.completions.create(

            model="llama-3.3-70b-versatile",

            messages=[
                {
                    "role": "user",
                    "content": prompt
                }
            ]

        )

        return response.choices[0].message.content

    except Exception as e:

        print("GROQ ERROR:", e)

        return f"GROQ ERROR: {e}"
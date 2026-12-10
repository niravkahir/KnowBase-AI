from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

application = FastAPI()

application.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@application.get("/dev/{id}")
def get_dev(id: int):
    return {
        "id": id,
        "name": "Parth",
        "branch": "Computer Engineering"
    }
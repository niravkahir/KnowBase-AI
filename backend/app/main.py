from fastapi import FastAPI

application = FastAPI()

@application.get("/dev/{id}")
def get_dev(id: int):
    return {
        "id": id,
        "name": "Parth",
        "branch": "Computer Engineering"
    }
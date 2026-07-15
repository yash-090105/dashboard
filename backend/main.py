from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import date

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Temporary database
employees = [
    {
        "name": "Rahul",
        "department": "Engineering",
        "status": "Completed",
        "joining_date": "2026-07-16"
    },
    {
        "name": "Priya",
        "department": "HR",
        "status": "Not Completed",
        "joining_date": "2026-07-15"
    },
    {
        "name": "Amit",
        "department": "IT",
        "status": "Completed",
        "joining_date": "2026-07-16"
    }
]


@app.get("/")
def home():
    return {"message": "Backend is running"}

@app.get("/dashboard")
def dashboard():
    today = date.today().isoformat()

    completed = sum(
        1
        for employee in employees
        if employee["status"] == "Completed"
    )

    pending = len(employees) - completed

    new_joiners = sum(
        1
        for employee in employees
        if employee["joining_date"] == today
    )

    return {
        "newJoiners": new_joiners,
        "completed": completed,
        "pending": pending
    }

@app.get("/employees")
def get_employees():
    return [
        {
            "name": "Aarav Sharma",
            "department": "Engineering",
            "role": "Frontend Developer",
            "status": "Completed"
        },
        {
            "name": "Priya Verma",
            "department": "HR",
            "role": "HR Executive",
            "status": "Not Completed"
        },
        {
            "name": "Rahul Singh",
            "department": "Marketing",
            "role": "Marketing Manager",
            "status": "Completed"
        },
        {
            "name": "Sneha Patel",
            "department": "Finance",
            "role": "Accountant",
            "status": "Not Completed"
        }
    ]
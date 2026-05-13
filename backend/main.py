print("AUTH FILE LOADED")

from auth import (
    hash_password,
    verify_password,
    create_access_token
)

print(hash_password)
from auth import (
    hash_password,
    verify_password,
    create_access_token
)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import SessionLocal
from database import engine
from models import Expense, Base, User
app = FastAPI()
Base.metadata.create_all(bind=engine)




origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



@app.get("/")
def home():
    return {"message": "FinSight AI Backend Running"}

@app.get("/expenses")
def get_expenses():

    db = SessionLocal()

    expenses = db.query(Expense).all()

    total = sum(expense.amount for expense in expenses)

    expense_list = []

    for expense in expenses:

        expense_list.append({
            "id": expense.id,
            "amount": expense.amount,
            "category": expense.category
        })

    return {
        "total_expenses": total,
        "all_expenses": expense_list
    }
@app.post("/add-expense")
def add_expense(expense: dict):

    db = SessionLocal()

    new_expense = Expense(
        amount=expense["amount"],
        category=expense["category"]
    )

    db.add(new_expense)

    db.commit()

    db.refresh(new_expense)

    return {
        "message": "Expense Added Successfully"
    }

@app.delete("/delete-expense/{expense_id}")
def delete_expense(expense_id: int):

    db = SessionLocal()

    expense = db.query(Expense).filter(
        Expense.id == expense_id
    ).first()

    if expense:

        db.delete(expense)

        db.commit()

    return {
        "message": "Expense Deleted"
    }
    return {
        "message": "Expense Deleted"
    }
@app.post("/signup")
def signup(user: dict):

    db = SessionLocal()

    existing_user = db.query(User).filter(
        User.username == user["username"]
    ).first()

    if existing_user:

        return {
            "message": "Username already exists"
        }

    hashed_password = hash_password(
        user["password"]
    )

    new_user = User(
        username=user["username"],
        password=hashed_password
    )

    db.add(new_user)

    db.commit()

    return {
        "message": "User created successfully"
    }


@app.get("/test-hash")
def test_hash():

    password = "1234"

    hashed = hash_password(password)

    return {
        "hashed": hashed
    }

    db = SessionLocal()

    existing_user = db.query(User).filter(
        User.username == user["username"]
    ).first()

    if existing_user:

        return {
            "message": "Username already exists"
        }

    hashed_password = hash_password(
        user["password"]
    )

    new_user = User(
        username=user["username"],
        password=hashed_password
    )

    db.add(new_user)

    db.commit()

    return {
        "message": "User created successfully"
    }
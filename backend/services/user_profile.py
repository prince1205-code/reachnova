import pandas as pd
from services.age_classifier import get_age_group


def get_user_profile(user_id):
    users = pd.read_csv("dummy_data/users.csv")

    user = users[users["id"] == user_id]

    if user.empty:
        return None

    user = user.iloc[0]

    profile = {
        "id": int(user["id"]),
        "name": user["name"],
        "email": user["email"],
        "age": int(user["age"]),
        "age_group": get_age_group(int(user["age"])),
        "city": user["city"],
        "interests": user["interest"].split(",")
    }

    return profile
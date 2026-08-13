import pandas as pd
from services.age_classifier import get_age_group

# Read CSV
users = pd.read_csv("dummy_data/users.csv")

# Create a new column
users["age_group"] = users["age"].apply(get_age_group)

# Print all users
print(users)
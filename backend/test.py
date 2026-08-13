from services.age_classifier import get_age_group

age = 20

age_group = get_age_group(age)

print(f"Age: {age}")
print(f"Age Group: {age_group}")
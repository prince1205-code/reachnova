def get_age_group(age):
    if 13 <= age <= 17:
        return "Teen"
    elif 18 <= age <= 25:
        return "Youth"
    elif 26 <= age <= 40:
        return "Adult"
    elif 41 <= age <= 60:
        return "Middle Age"
    else:
        return "Senior"
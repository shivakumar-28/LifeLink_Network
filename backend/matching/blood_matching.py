from donors.models import Donor


def match_blood_donors(recipient):

    donors = Donor.objects.filter(
        is_blood_donor=True
    )

    matches = []

    for donor in donors:

        score = 0

        if donor.blood_group == recipient.blood_group:
            score += 60

        if donor.city.lower() == recipient.city.lower():
            score += 20

        score += min(
            recipient.emergency_level,
            20
        )

        matches.append({
            "donor_id": donor.id,
            "name": donor.full_name,
            "blood_group": donor.blood_group,
            "city": donor.city,
            "score": score
        })

    return sorted(
        matches,
        key=lambda x: x["score"],
        reverse=True
    )
from donors.models import Donor


def match_organ_donors(recipient):

    donors = Donor.objects.all()

    matches = []

    for donor in donors:

        score = 0

        if (
            recipient.organ_needed and
            recipient.organ_needed in donor.organs
        ):
            score += 70

        if donor.city.lower() == recipient.city.lower():
            score += 20

        score += min(
            recipient.emergency_level,
            10
        )

        matches.append({
            "donor_id": donor.id,
            "name": donor.full_name,
            "organs": donor.organs,
            "city": donor.city,
            "score": score
        })

    return sorted(
        matches,
        key=lambda x: x["score"],
        reverse=True
    )
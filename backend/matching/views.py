from rest_framework.decorators import api_view
from rest_framework.response import Response

from recipients.models import Recipient

from .blood_matching import (
    match_blood_donors
)

from .organ_matching import (
    match_organ_donors
)


@api_view(['POST'])
def match_donors(request):

    recipient_id = request.data.get(
        "recipient_id"
    )

    try:

        recipient = Recipient.objects.get(
            id=recipient_id
        )

    except Recipient.DoesNotExist:

        return Response(
            {
                "error":
                "Recipient not found"
            },
            status=404
        )

    if recipient.request_type == "Blood":

        matches = match_blood_donors(
            recipient
        )

    elif recipient.request_type == "Organ":

        matches = match_organ_donors(
            recipient
        )

    else:

        return Response(
            {
                "error":
                "Invalid request type"
            },
            status=400
        )

    return Response(matches)
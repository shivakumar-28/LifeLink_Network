from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import EmergencyRequest
from .serializers import (
    EmergencyRequestSerializer
)


@api_view(['GET', 'POST'])
def emergency_list(request):

    if request.method == 'GET':

        requests = (
            EmergencyRequest.objects.all()
        )

        serializer = (
            EmergencyRequestSerializer(
                requests,
                many=True
            )
        )

        return Response(serializer.data)

    elif request.method == 'POST':

        serializer = EmergencyRequestSerializer(
        data=request.data
    )

    if serializer.is_valid():

        emergency = serializer.save()

        from donors.models import Donor

        matches = []

        donors = Donor.objects.all()

        for donor in donors:

            score = 0

            if (
                emergency.request_type == "Blood"
            ):

                if (
                    donor.blood_group ==
                    emergency.blood_group
                ):
                    score += 60

            elif (
                emergency.request_type == "Organ"
            ):

                if (
                    emergency.organ_needed
                    in donor.organs
                ):
                    score += 70

            if (
                donor.city.lower()
                in emergency.hospital.lower()
            ):
                score += 20

            urgency_bonus = {
                "critical": 10,
                "high": 5,
                "standard": 2
            }

            score += urgency_bonus.get(
                emergency.urgency,
                0
            )

            if score > 0:

               matches.append({

                "donor_id": donor.id,

                "name": donor.full_name,

                "blood_group": donor.blood_group,

                "city": donor.city,

                "score": score,

                "status": "available",

                "distance": "5 km",

                "eta": "10 mins",

                "matchPercentage": score,

                "responseTime": "2 mins",

                "contact": donor.phone_number,
            })

        matches.sort(
            key=lambda x: x["score"],
            reverse=True
        )

        return Response({

            "emergency_request":
            serializer.data,

            "matched_donors":
            matches[:10]

        })

    return Response(
        serializer.errors,
        status=400
    )

from rest_framework import generics
from .models import EmergencyRequest
from .serializers import EmergencyRequestSerializer


class EmergencyRequestListCreateView(generics.ListCreateAPIView):
    queryset = EmergencyRequest.objects.all().order_by('-created_at')
    serializer_class = EmergencyRequestSerializer


class EmergencyRequestDetailView(generics.RetrieveAPIView):
    queryset = EmergencyRequest.objects.all()
    serializer_class = EmergencyRequestSerializer
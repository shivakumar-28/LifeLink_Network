from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import permission_classes
from .models import Donor, DonationHistory
from .serializers import DonorSerializer, DonationHistorySerializer
from rest_framework import generics


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_donor(request):
    """
    Get the currently logged-in user's donor profile.
    Returns donor data if exists, or {registered: false} with 404 if not found.
    """
    try:
        donor = Donor.objects.get(user=request.user)
        serializer = DonorSerializer(donor)
        return Response(serializer.data)
    except Donor.DoesNotExist:
        return Response(
            {"registered": False},
            status=404
        )


@api_view(['GET', 'POST'])
@permission_classes([IsAuthenticated])
def donor_list(request):

    if request.method == 'GET':

        donors = Donor.objects.all()

        serializer = DonorSerializer(
            donors,
            many=True
        )

        return Response(serializer.data)

    elif request.method == 'POST':

        if Donor.objects.filter(user=request.user).exists():
            return Response(
                {"detail": "You are already registered as donor"},
                status=400,
            )

        serializer = DonorSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save(user=request.user)

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )


@api_view(['GET', 'PUT', 'DELETE'])
def donor_detail(request, pk):

    try:
        donor = Donor.objects.get(pk=pk)

    except Donor.DoesNotExist:

        return Response(
            {"error": "Donor not found"},
            status=404
        )

    if request.method == 'GET':

        serializer = DonorSerializer(donor)

        return Response(serializer.data)

    elif request.method == 'PUT':

        serializer = DonorSerializer(
            donor,
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

            return Response(serializer.data)

        return Response(
            serializer.errors,
            status=400
        )

    elif request.method == 'DELETE':

        donor.delete()

        return Response(
            {"message": "Donor deleted successfully"}
        )

class DonationHistoryListView(generics.ListAPIView):
    serializer_class = DonationHistorySerializer

    def get_queryset(self):
        donor_id = self.request.GET.get('donor')
        queryset = DonationHistory.objects.all().order_by('-donation_date')
        if donor_id:
            queryset = queryset.filter(donor_id=donor_id)
        return queryset
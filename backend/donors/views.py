from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Donor, DonationHistory
from .serializers import DonorSerializer, DonationHistorySerializer
from rest_framework import generics


@api_view(['GET', 'POST'])
def donor_list(request):

    if request.method == 'GET':

        donors = Donor.objects.all()

        serializer = DonorSerializer(
            donors,
            many=True
        )

        return Response(serializer.data)

    elif request.method == 'POST':

        serializer = DonorSerializer(
            data=request.data
        )

        if serializer.is_valid():

            serializer.save()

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
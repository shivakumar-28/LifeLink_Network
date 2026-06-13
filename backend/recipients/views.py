from rest_framework.decorators import api_view
from rest_framework.response import Response

from .models import Recipient
from .serializers import RecipientSerializer


@api_view(['GET', 'POST'])
def recipient_list(request):

    if request.method == 'GET':

        recipients = Recipient.objects.all()

        serializer = RecipientSerializer(
            recipients,
            many=True
        )

        return Response(serializer.data)

    elif request.method == 'POST':

        serializer = RecipientSerializer(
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
def recipient_detail(request, pk):

    try:
        recipient = Recipient.objects.get(pk=pk)

    except Recipient.DoesNotExist:

        return Response(
            {"error": "Recipient not found"},
            status=404
        )

    if request.method == 'GET':

        serializer = RecipientSerializer(
            recipient
        )

        return Response(serializer.data)

    elif request.method == 'PUT':

        serializer = RecipientSerializer(
            recipient,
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

        recipient.delete()

        return Response(
            {
                "message":
                "Recipient deleted successfully"
            }
        )
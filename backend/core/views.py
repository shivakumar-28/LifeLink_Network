from rest_framework.response import Response
from rest_framework.decorators import api_view


@api_view(['GET'])
def hello_lifelink(request):

    data = {
        "message": "LifeLink Backend Running Successfully 🚀"
    }

    return Response(data)
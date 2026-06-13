from django.urls import path
from .views import (
    recipient_list,
    recipient_detail
)

urlpatterns = [

    path(
        'recipients/',
        recipient_list
    ),

    path(
        'recipients/<int:pk>/',
        recipient_detail
    ),

]
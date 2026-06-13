from django.urls import path

from .views import emergency_list, EmergencyRequestListCreateView, EmergencyRequestDetailView

urlpatterns = [

    path(
        'emergency/',
        emergency_list
    ),

    path(
        'emergency/',
        EmergencyRequestListCreateView.as_view(),
        name='emergency-list-create'
    ),

    path(
        'emergency/<int:pk>/',
        EmergencyRequestDetailView.as_view(),
        name='emergency-detail'
    ),
]
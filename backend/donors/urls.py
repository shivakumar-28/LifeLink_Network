from django.urls import path
from .views import donor_list, donor_detail, DonationHistoryListView

urlpatterns = [

    path(
        'donors/',
        donor_list
    ),

    path(
        'donors/<int:pk>/',
        donor_detail
    ),

     path(
        'donation-history/',
        DonationHistoryListView.as_view(),
        name='donation-history'
    ),

]
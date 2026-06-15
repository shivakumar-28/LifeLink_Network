from django.urls import path
from .views import donor_list, donor_detail, current_donor, DonationHistoryListView

urlpatterns = [

    path(
        'donors/me/',
        current_donor,
        name='current_donor'
    ),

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
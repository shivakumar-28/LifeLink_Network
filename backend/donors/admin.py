from django.contrib import admin
from .models import Donor, DonationHistory


admin.site.register(Donor)
admin.site.register(DonationHistory)
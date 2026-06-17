from django.contrib import admin
from .models import Donor, DonationHistory


@admin.register(Donor)
class DonorAdmin(admin.ModelAdmin):
    list_display = (
        'full_name',
        'age',
        'phone_number',
        'state',
        'district',
        'city',
        'is_blood_donor',
        'blood_group',
        'created_at',
    )
    search_fields = ('full_name', 'phone_number', 'aadhaar_number', 'city', 'state', 'district')
    list_filter = ('is_blood_donor', 'blood_group', 'state')


admin.site.register(DonationHistory)

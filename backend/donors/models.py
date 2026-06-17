from django.db import models
from django.conf import settings


class Donor(models.Model):

    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        null=True,
        blank=True
    )

    BLOOD_GROUPS = [
        ('A+', 'A+'),
        ('A-', 'A-'),
        ('B+', 'B+'),
        ('B-', 'B-'),
        ('AB+', 'AB+'),
        ('AB-', 'AB-'),
        ('O+', 'O+'),
        ('O-', 'O-'),
    ]

    full_name = models.CharField(max_length=200)

    age = models.IntegerField()

    aadhaar_number = models.CharField(
    max_length=12,
    unique=True,
    blank=True,
)

    phone_number = models.CharField(max_length=15)

    blood_group = models.CharField(
       max_length=5,
        choices=BLOOD_GROUPS,
        blank=True,
    )

    is_blood_donor = models.BooleanField(default=False)

    organs = models.JSONField(default=list)

    state = models.CharField(max_length=100, default='')
    district = models.CharField(max_length=100, default='')
    city = models.CharField(max_length=100)

    created_at = models.DateTimeField(auto_now_add=True)

    donation_score = models.IntegerField(default=0)
    lives_saved = models.IntegerField(default=0)
    hero_rank = models.IntegerField(default=999)
    total_donations = models.IntegerField(default=0)

    latitude = models.FloatField(
        null=True,
        blank=True
    )

    longitude = models.FloatField(
        null=True,
        blank=True
    )
    def __str__(self):
        return self.full_name


class DonationHistory(models.Model):

    donor = models.ForeignKey(
        Donor,
        on_delete=models.CASCADE
    )

    donation_type = models.CharField(max_length=100)

    hospital = models.CharField(max_length=200)

    impact = models.CharField(max_length=50)

    donation_date = models.DateField()

    def __str__(self):
        return f"{self.donor.full_name} - {self.donation_type}"
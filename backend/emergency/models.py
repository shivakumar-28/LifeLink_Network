from django.db import models


class EmergencyRequest(models.Model):

    REQUEST_TYPES = [
        ('Blood', 'Blood'),
        ('Organ', 'Organ')
    ]

    URGENCY_LEVELS = [
        ('critical', 'Critical'),
        ('high', 'High'),
        ('standard', 'Standard')
    ]

    request_type = models.CharField(
        max_length=20,
        choices=REQUEST_TYPES
    )

    blood_group = models.CharField(
        max_length=5,
        blank=True
    )

    organ_needed = models.CharField(
        max_length=100,
        blank=True
    )

    urgency = models.CharField(
        max_length=20,
        choices=URGENCY_LEVELS
    )

    hospital = models.CharField(
        max_length=255
    )

    contact_phone = models.CharField(
        max_length=20
    )

    notes = models.TextField(
        blank=True
    )

    status = models.CharField(
        max_length=20,
        default='Active'
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    latitude = models.FloatField(
        null=True,
        blank=True
    )

    longitude = models.FloatField(
        null=True,
        blank=True
    )

    def __str__(self):
        return f"{self.request_type} - {self.hospital}"
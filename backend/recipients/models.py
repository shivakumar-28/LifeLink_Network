from django.db import models
# from django.conf import settings

class Recipient(models.Model):

    # user = models.OneToOneField(
    # settings.AUTH_USER_MODEL,
    # on_delete=models.CASCADE,
    # null=True,
    # blank=True
    # )

    REQUEST_TYPES = [
        ('Blood', 'Blood'),
        ('Organ', 'Organ'),
    ]

    full_name = models.CharField(max_length=200)

    age = models.IntegerField()

    blood_group = models.CharField(
        max_length=5,
        blank=True
    )

    organ_needed = models.CharField(
        max_length=100,
        blank=True
    )

    request_type = models.CharField(
        max_length=20,
        choices=REQUEST_TYPES
    )

    city = models.CharField(max_length=100)

    hospital_name = models.CharField(max_length=200)

    emergency_level = models.IntegerField(
        default=5
    )

    phone_number = models.CharField(
    max_length=15,
    blank=True,
    null=True
    )

    medical_notes = models.TextField(blank=True)

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.full_name
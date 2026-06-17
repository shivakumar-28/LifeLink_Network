from rest_framework import serializers
from .models import Donor, DonationHistory
import re


class DonorSerializer(serializers.ModelSerializer):

    badges = serializers.SerializerMethodField()

    class Meta:
        model = Donor
        fields = '__all__'

    def validate_age(self, value):
        if value < 18:
            raise serializers.ValidationError('Donor must be above 18 years.')
        return value

    def validate_aadhaar_number(self, value):
        digits = re.sub(r'\D', '', str(value))
        if len(digits) != 12:
            raise serializers.ValidationError('Aadhaar must contain exactly 12 digits.')
        return digits

    def validate_phone_number(self, value):
        digits = re.sub(r'\D', '', str(value))
        if len(digits) != 10:
            raise serializers.ValidationError('Phone must contain exactly 10 digits.')
        return digits

    def get_badges(self, obj):

        badges = []

        organ_donations = DonationHistory.objects.filter(
            donor=obj,
            donation_type__icontains='organ'
        ).count()

        if obj.total_donations >= 1:
            badges.append("first-saver")

        if obj.lives_saved >= 5:
            badges.append("lifeline-hero")

        if organ_donations >= 1:
            badges.append("organ-hope")

        if obj.total_donations >= 10:
            badges.append("rare-blood")

        if obj.total_donations >= 25:
            badges.append("platinum-donor")

        if obj.lives_saved >= 25:
            badges.append("legend")

        

        if organ_donations >= 1:
            badges.append("Organ Hope Guardian")

        return badges


class DonationHistorySerializer(serializers.ModelSerializer):

    class Meta:
        model = DonationHistory
        fields = '__all__'

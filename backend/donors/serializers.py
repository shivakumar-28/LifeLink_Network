from rest_framework import serializers
from .models import Donor, DonationHistory


class DonorSerializer(serializers.ModelSerializer):

    badges = serializers.SerializerMethodField()

    class Meta:
        model = Donor
        fields = '__all__'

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
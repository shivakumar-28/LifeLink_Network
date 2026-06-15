import re

from django.contrib.auth import authenticate
from django.contrib.auth import get_user_model
from rest_framework import serializers

User = get_user_model()

EMAIL_REGEX = re.compile(r'^[^\s@]+@[^\s@]+\.[^\s@]+$')


class UserSerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()
    member_since = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ('id', 'email', 'name', 'first_name', 'last_name', 'member_since', 'date_joined')
        read_only_fields = fields

    def get_name(self, obj):
        full_name = obj.get_full_name().strip()
        return full_name or obj.username

    def get_member_since(self, obj):
        if obj.date_joined:
            return obj.date_joined.strftime('%Y-%m')
        return None


class RegisterSerializer(serializers.Serializer):
    name = serializers.CharField(max_length=150, trim_whitespace=True)
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True, min_length=6)

    def validate_email(self, value):
        email = value.strip().lower()
        if not EMAIL_REGEX.match(email):
            raise serializers.ValidationError('Please enter a valid email address.')
        if User.objects.filter(email__iexact=email).exists():
            raise serializers.ValidationError('An account with this email already exists. Please sign in.')
        return email

    def validate_password(self, value):
        if len(value) < 6:
            raise serializers.ValidationError('Password must be at least 6 characters.')
        return value

    def create(self, validated_data):
        email = validated_data['email']
        name = validated_data['name'].strip()
        password = validated_data['password']

        user = User.objects.create_user(
            username=email,
            email=email,
            password=password,
            first_name=name,
        )
        return user


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, attrs):
        email = attrs.get('email', '').strip().lower()
        password = attrs.get('password', '')

        if not EMAIL_REGEX.match(email):
            raise serializers.ValidationError({'email': 'Please enter a valid email address.'})

        if not password:
            raise serializers.ValidationError({'password': 'Password is required.'})

        user = authenticate(
            request=self.context.get('request'),
            username=email,
            password=password,
        )

        if user is None:
            try:
                existing = User.objects.get(email__iexact=email)
            except User.DoesNotExist:
                raise serializers.ValidationError('Invalid email or password.')

            if not existing.is_active:
                raise serializers.ValidationError('This account has been deactivated.')

            raise serializers.ValidationError('Invalid email or password.')

        attrs['user'] = user
        return attrs

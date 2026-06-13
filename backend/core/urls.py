from django.urls import path
from .views import hello_lifelink

urlpatterns = [
    path('', hello_lifelink),
]
from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='index'),
    path('api/recordes/', views.api_recordes, name='api_recordes'),
    path('api/verifica/', views.api_verifica_recorde, name='api_verifica'),
    path('api/salva/', views.api_salva_recorde, name='api_salva'),
]

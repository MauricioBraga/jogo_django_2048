from django.contrib import admin
from .models import Recorde


@admin.register(Recorde)
class RecordeAdmin(admin.ModelAdmin):
    list_display = ('nome', 'pontuacao', 'data')
    ordering = ('-pontuacao',)

from django.db import models


class Recorde(models.Model):
    """Armazena os recordes dos jogadores."""
    nome = models.CharField(max_length=50)
    pontuacao = models.IntegerField()
    data = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-pontuacao']
        verbose_name = 'Recorde'
        verbose_name_plural = 'Recordes'

    def __str__(self):
        return f"{self.nome} — {self.pontuacao} pts"

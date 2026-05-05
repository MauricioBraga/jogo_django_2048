import json
from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.http import require_POST, require_GET
from django.views.decorators.csrf import csrf_exempt
from .models import Recorde

TOP_N = 10  # número de recordes exibidos


def index(request):
    """Página principal do jogo."""
    recordes = Recorde.objects.order_by('-pontuacao')[:TOP_N]
    return render(request, 'game/index.html', {'recordes': recordes})


@require_GET
def api_recordes(request):
    """Retorna os top 10 recordes em JSON."""
    recordes = list(
        Recorde.objects.order_by('-pontuacao')
                       .values('nome', 'pontuacao')[:TOP_N]
    )
    return JsonResponse({'recordes': recordes})


@require_GET
def api_verifica_recorde(request):
    """
    Verifica se a pontuação enviada entra no top 10.
    Parâmetro GET: pontuacao=<int>
    Retorna: { 'entra': bool, 'posicao': int|null }
    """
    try:
        pontuacao = int(request.GET.get('pontuacao', 0))
    except (ValueError, TypeError):
        return JsonResponse({'erro': 'Pontuação inválida'}, status=400)

    total = Recorde.objects.count()

    # Se há menos de 10 recordes, qualquer pontuação > 0 entra
    if total < TOP_N:
        if pontuacao > 0:
            # Calcula a posição (quantos têm pontuação maior + 1)
            maiores = Recorde.objects.filter(pontuacao__gt=pontuacao).count()
            posicao = maiores + 1
            return JsonResponse({'entra': True, 'posicao': posicao})
        return JsonResponse({'entra': False, 'posicao': None})

    # Verifica se bate o 10º lugar
    decimo = Recorde.objects.order_by('-pontuacao')[TOP_N - 1]
    if pontuacao > decimo.pontuacao:
        maiores = Recorde.objects.filter(pontuacao__gt=pontuacao).count()
        posicao = maiores + 1
        return JsonResponse({'entra': True, 'posicao': posicao})

    return JsonResponse({'entra': False, 'posicao': None})


@csrf_exempt
@require_POST
def api_salva_recorde(request):
    """
    Salva um novo recorde.
    Body JSON: { "nome": "...", "pontuacao": <int> }
    """
    try:
        data = json.loads(request.body)
        nome = str(data.get('nome', '')).strip()[:50]
        pontuacao = int(data.get('pontuacao', 0))
    except (ValueError, KeyError, json.JSONDecodeError):
        return JsonResponse({'erro': 'Dados inválidos'}, status=400)

    if not nome:
        return JsonResponse({'erro': 'Nome não pode ser vazio'}, status=400)

    if pontuacao <= 0:
        return JsonResponse({'erro': 'Pontuação inválida'}, status=400)

    Recorde.objects.create(nome=nome, pontuacao=pontuacao)

    # Remove recordes excedentes (mantém somente top 10)
    ids_top10 = list(
        Recorde.objects.order_by('-pontuacao').values_list('id', flat=True)[:TOP_N]
    )
    Recorde.objects.exclude(id__in=ids_top10).delete()

    recordes = list(
        Recorde.objects.order_by('-pontuacao').values('nome', 'pontuacao')[:TOP_N]
    )
    return JsonResponse({'ok': True, 'recordes': recordes})

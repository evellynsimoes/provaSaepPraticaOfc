from django.urls import path
from .views import *
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path("produtos/", ProdutoListCreateAPIView.as_view(), name="produtos"),
    path("produtos/<int:pk>/", ProdutoRetrieveUpdateDestroyAPIView.as_view(), name="produto_detalhe"),
    path("movimentacoes/", MovimentacaoEstoqueListCreateAPIView.as_view(), name="movimentacoes")
]
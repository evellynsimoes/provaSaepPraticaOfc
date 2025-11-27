from django.shortcuts import render
from .models import *
from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView, ListAPIView
from .serializers import UsuarioSerializer, ProdutoSerializer, MovimentacaoEstoqueSerializer
from rest_framework_simplejwt.views import TokenObtainPairView

class LoginView(TokenObtainPairView):
    serializer_class = TokenObtainPairSerializerCustom

class ProdutoListCreateAPIView(ListCreateAPIView):
    queryset = Produto.objects.all()
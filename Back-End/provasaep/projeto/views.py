from django.shortcuts import render
from .models import *
from rest_framework.generics import ListCreateAPIView, RetrieveUpdateDestroyAPIView, CreateAPIView
from .serializers import UsuarioSerializer, ProdutoSerializer, MovimentacaoEstoqueSerializer, TokenObtainPairSerializerCustom
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework.permissions import IsAuthenticated
from rest_framework.permissions import AllowAny

class LoginView(TokenObtainPairView):
    serializer_class = TokenObtainPairSerializerCustom

class ProdutoListCreateAPIView(ListCreateAPIView):
    queryset = Produto.objects.all().order_by('nome')
    serializer_class = ProdutoSerializer
    permission_classes = [IsAuthenticated]

class ProdutoRetrieveUpdateDestroyAPIView(RetrieveUpdateDestroyAPIView):
    queryset = Produto.objects.all().order_by('nome')
    serializer_class = ProdutoSerializer
    lookup_field = 'pk'
    permission_classes = [IsAuthenticated]

class MovimentacaoEstoqueListCreateAPIView(ListCreateAPIView):
    queryset = MovimentacaoEstoque.objects.all()
    serializer_class = MovimentacaoEstoqueSerializer
    permission_classes = [IsAuthenticated]
from rest_framework import serializers
from .models import *
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
import re

class UsuarioSerializer(serializers.ModelSerializer):

    class Meta:
        model = Usuario
        fields = ['id', 'username', 'password', 'nome_completo']
        extra_kwargs = {
            "password": {"write_only": True}
        }

    def validate_nome(self, value):
        import re
        if not re.match (r'^[A-Za-zÀ-ÿ\s]+$', value):
            raise serializers.ValidationError("O nome deve conter apenas letras")
        return value    
    
    def create(self, validated_data):
        user = Usuario.objects.create_user(
            username=validated_data['username'],
            nome_completo=validated_data['nome_completo'],
            password=validated_data['password']
        )
        return user
    
    def update(self, instance, validated_data):
        password = validated_data.pop('password', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        if password:
            instance.set_password(password)

        instance.save()
        return instance
    
class TokenObtainPairSerializerCustom(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        data['nome_completo'] = self.user.nome_completo
        return data
    
class ProdutoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Produto
        fields = '__all__'

class MovimentacaoEstoqueSerializer(serializers.ModelSerializer):
    class Meta:
        model = MovimentacaoEstoque
        fields = '__all__'

    def create(self, validated_data):
        produto = validated_data['produto']
        quantidade = validated_data['quantidade']
        tipo = validated_data['tipo']

        if tipo == 'e':
            produto.estoque_atual += quantidade
        else:
            produto.estoque_atual -= quantidade

        produto.save()

        movimentacao = MovimentacaoEstoque.objects.create(**validated_data)
    
        self.context['alerta'] = None
        if tipo == 's' and produto.estoque_atual < produto.estoque_minimo:
            self.context['alerta'] = f"Estoque de '{produto.nome}' está abaixo do mínimo!"

        return movimentacao

    def to_representation(self, instance):
        data = super().to_representation(instance)

        alerta = self.context.get('alerta')
        if alerta:
            data['alerta'] = alerta

        return data
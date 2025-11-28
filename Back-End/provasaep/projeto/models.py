from django.db import models
from django.contrib.auth.models import AbstractUser

class Usuario(AbstractUser):
    nome_completo = models.CharField(max_length=150)

    def __str__(self):
        return self.username
    
class Produto(models.Model):
    nome = models.CharField(max_length=100)
    categoria = models.CharField(
        max_length=50,
        choices=[
            ("smartphone", "Smartphone"),
            ("notebook", "Notebook"),
            ("smart_tv", "Smart TV")
        ]
    )
    descricao = models.TextField(blank=True, max_length=300)
    tensao = models.CharField(max_length=100)
    dimensoes = models.CharField(max_length=200)
    resolucao = models.CharField(max_length=50)
    armazenamento = models.CharField(max_length=100)
    conectividade = models.CharField(max_length=100)

    estoque_atual = models.IntegerField(default=0)
    estoque_minimo = models.IntegerField(default=5)

    def __str__(self):
        return self.nome


class MovimentacaoEstoque(models.Model):
    Tipo_movimento = [
        ("e", "Entrada"),
        ("s", "Saída")
    ]

    produto = models.ForeignKey(Produto, on_delete=models.CASCADE)
    usuario = models.ForeignKey("Usuario", on_delete=models.SET_NULL, null=True)
    tipo = models.CharField(max_length=10, choices=Tipo_movimento)
    quantidade = models.IntegerField()
    data_movimentacao = models.DateField()

    def __str__(self):
        return f"{self.tipo} - {self.produto.nome} ({self.quantidade})"

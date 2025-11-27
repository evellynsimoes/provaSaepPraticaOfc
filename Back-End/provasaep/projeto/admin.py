from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import Usuario, Produto, MovimentacaoEstoque

class UsuarioAdmin(UserAdmin):
    model = Usuario

    fieldsets = UserAdmin.fieldsets + (
        ("Informações adicionais", {
            "fields": ("nome_completo",)
        }),
    )

    add_fieldsets = UserAdmin.add_fieldsets + (
        ("Informações adicionais", {
            "fields": ("nome_completo",)
        }),
    )

admin.site.register(Usuario, UsuarioAdmin)
admin.site.register(Produto)
admin.site.register(MovimentacaoEstoque)

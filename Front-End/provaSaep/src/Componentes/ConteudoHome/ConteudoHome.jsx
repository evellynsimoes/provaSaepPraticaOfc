import { Package, Smartphone, Laptop, Tv, AlertTriangle } from 'lucide-react';
import EstatisticaCard from '../EstatisticaCard/EstatisticaCard';
import { InventoryChart } from '../InvetoryChart/InventoryChart';
import estilo from './ConteudoHome.module.css';
import { useState, useEffect } from 'react';

export function ConteudoHome() {
  const estatisticas = [
    {
      titulo: 'Total de Produtos',
      valor: '1,234',
      icone: Package,
      tendencia: '+12%',
      tendenciaPositiva: true,
    },
    {
      titulo: 'Smartphones',
      valor: '456',
      icone: Smartphone,
      tendencia: '+8%',
      tendenciaPositiva: true,
    },
    {
      titulo: 'Notebooks',
      valor: '342',
      icone: Laptop,
      tendencia: '+15%',
      tendenciaPositiva: true,
    },
    {
      titulo: 'Smart TVs',
      valor: '189',
      icone: Tv,
      tendencia: '-3%',
      tendenciaPositiva: false,
    },
  ];

  const [produtosCriticos, setProdutosCriticos] = useState(0);

  useEffect(() => {
    const carregarDados = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://127.0.0.1:8000/api/produtos/", {
          headers: { Authorization: `Bearer ${token}` }
        });

        const produtos = response.data;

        const calcularStatus = (atual, minimo) => {
          atual = Number(atual);
          minimo = Number(minimo);

          if (atual === 0) return "Sem Estoque";
          if (atual < minimo) return "Quase Sem Estoque";
          if (atual === minimo) return "Estoque Baixo";
          return "Em Estoque";
        };


        const totalCriticos = produtos.filter(p => {
          const status = calcularStatus(p.estoque_atual, p.estoque_minimo);
          return status === "Sem Estoque" || status === "Quase Sem Estoque";
        }).length;


        setProdutosCriticos(totalCriticos);

      } catch (error) {
        console.error("Erro ao carregar produtos:", error);
      }
    };

    carregarDados();
  }, []);

  return (
    <main className={estilo.containerPrincipal}>

      {/* Cards de estatísticas */}
      <div className={estilo.gradeEstatisticas}>
        {estatisticas.map((item, index) => (
          <EstatisticaCard key={index} {...item} />
        ))}
      </div>

      {/* Alerta */}
      <div className={estilo.alertaReposicao}>
        <div className={estilo.alertaConteudo}>
          <AlertTriangle className={estilo.alertaIcone} />
          <p className={estilo.alertaTexto}>
            <span className={estilo.alertaDestaque}>{produtosCriticos} produtos</span> com estoque baixo necessitam reposição
          </p>
        </div>
      </div>


      {/* Gráficos */}
      <div className={estilo.secaoGraficos}>

        <InventoryChart />

        <div className={estilo.cardCategorias}>
          <h3 className={estilo.tituloCategorias}>Categorias mais Vendidas</h3>

          <div className={estilo.listaCategorias}>
            {[
              { nome: 'Smartphones', porcentagem: 85, cor: estilo.barra85 },
              { nome: 'Notebooks', porcentagem: 70, cor: estilo.barra70 },
              { nome: 'Smart TVs', porcentagem: 55, cor: estilo.barra55 },
            ].map((item, index) => (
              <div key={index} className={estilo.itemCategoria}>
                <div className={estilo.itemCabecalho}>
                  <span>{item.nome}</span>
                  <span className={estilo.porcentagem}>{item.porcentagem}%</span>
                </div>

                <div className={estilo.barraFundo}>
                  <div
                    className={`${estilo.barraProgresso} ${item.cor}`}
                    style={{ width: `${item.porcentagem}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </main>
  );
}

import React, { useEffect, useState } from "react";
import axios from "axios";
import { Edit, Trash2, MoreVertical } from "lucide-react";
import estilo from "./TabelaProdutos.module.css";

export default function TabelaProdutos({ searchTerm, reloadTable, onEdit, abrirMovimentacao }) {
  const [products, setProducts] = useState([]);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [produtos, setProdutos] = useState([]);

  // Buscar produtos do backend
  useEffect(() => {
    const carregarProdutos = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://127.0.0.1:8000/api/produtos/", {
          headers: { Authorization: `Bearer ${token}` }
        });

        setProdutos(response.data);

        // Verificar estoque baixo
        const estoqueBaixo = response.data.filter(p => Number(p.estoque_atual) < 5);
        if (estoqueBaixo.length > 0) {
          alert("Atenção! Alguns produtos estão com estoque abaixo de 5 e precisam de reposição.");
        }

      } catch (error) {
        console.error("Erro ao carregar produtos:", error);
      }
    };

    carregarProdutos();
  }, [reloadTable]);


  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja excluir este produto?")) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://127.0.0.1:8000/api/produtos/${id}/`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      // atualiza os produtos sem recarregar a página
      setProducts(prev => prev.filter(p => p.id !== id));

    } catch (error) {
      console.error("Erro ao deletar produto:", error);
      alert("Erro ao deletar produto");
    }
  };

  const filteredProducts = produtos.filter(product =>
    product.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.categoria.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.descricao.toLowerCase().includes(searchTerm.toLowerCase())
  );


  // Status automático conforme estoque
  const getStatus = (atual, minimo) => {
    if (atual === 0) return "Sem Estoque";
    if (atual < minimo) return "Quase Sem Estoque";
    if (atual === minimo) return "Estoque Baixo";
    return "Em Estoque";
  };

  const getStatusClass = (atual, minimo) => {
    const status = getStatus(atual, minimo);

    if (status === "Em Estoque") return estilo.statusEmEstoque;
    if (status === "Estoque Baixo") return estilo.statusBaixo;
    if (status === "Quase Sem Estoque") return estilo.statusQuase;
    if (status === "Sem Estoque") return estilo.statusSem;
    return estilo.statusPadrao;
  };

  return (
    <div className={estilo.tabelaWrapper}>
      <table className={estilo.tabela}>
        <thead className={estilo.cabecalho}>
          <tr>
            <th className={estilo.colunaCabecalho}><input type="checkbox" /></th>
            <th className={estilo.colunaCabecalho}>Nome</th>
            <th className={estilo.colunaCabecalho}>Categoria</th>
            <th className={estilo.colunaCabecalho}>Descrição</th>
            <th className={estilo.colunaCabecalho}>Tensão</th>
            <th className={estilo.colunaCabecalho}>Dimensões</th>
            <th className={estilo.colunaCabecalho}>Resolução</th>
            <th className={estilo.colunaCabecalho}>Armazenamento</th>
            <th className={estilo.colunaCabecalho}>Conectividade</th>
            <th className={estilo.colunaCabecalho}>Estoque Atual</th>
            <th className={estilo.colunaCabecalho}>Estoque Mínimo</th>
            <th className={estilo.colunaCabecalho}>Status</th>
            <th className={estilo.colunaCabecalho}>Ações</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map(product => (
            <tr key={product.id} className={estilo.linha}>
              <td className={estilo.coluna}>
                <input
                  type="checkbox"
                  checked={selectedProducts.includes(product.id)}
                  onChange={() => {
                    setSelectedProducts(prev =>
                      prev.includes(product.id)
                        ? prev.filter(id => id !== product.id)
                        : [...prev, product.id]
                    );
                  }}
                />
              </td>

              <td className={estilo.coluna}>{product.nome}</td>
              <td className={estilo.coluna}>{product.categoria}</td>
              <td className={estilo.coluna}>{product.descricao}</td>
              <td className={estilo.coluna}>{product.tensao}</td>
              <td className={estilo.coluna}>{product.dimensoes}</td>
              <td className={estilo.coluna}>{product.resolucao}</td>
              <td className={estilo.coluna}>{product.armazenamento}</td>
              <td className={estilo.coluna}>{product.conectividade}</td>
              <td className={estilo.coluna}>{product.estoque_atual}</td>
              <td className={estilo.coluna}>{product.estoque_minimo}</td>

              <td className={estilo.coluna}>
                <span className={`${estilo.statusTag} ${getStatusClass(product.estoque_atual, product.estoque_minimo)}`}>
                  {getStatus(product.estoque_atual, product.estoque_minimo)}
                </span>
              </td>

              <td className={estilo.coluna}>
                <div className={estilo.acoes}>
                  <button
                    className={estilo.botaoEditar}
                    onClick={() => onEdit(product)}
                  >
                    <Edit size={16} />
                  </button>
                  <button className={estilo.botaoExcluir} onClick={() => handleDelete(product.id)}><Trash2 size={16} /></button>
                  <button
                    className={estilo.botaoMenu}
                    onClick={() => abrirMovimentacao(product)}
                  >
                    <MoreVertical size={16} />
                  </button>

                </div>
              </td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

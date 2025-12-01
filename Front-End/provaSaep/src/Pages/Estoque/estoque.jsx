import React, { useState, useEffect } from "react";
import { Search, Plus } from "lucide-react";
import axios from "axios";
import TabelaProdutos from "../../Componentes/TabelaProdutos";
import estilo from "./Estoque.module.css";
import { Header } from "../../Componentes/Header/Header";
import { data } from "react-router-dom";

function ModalMovimentacao({ isOpen, onClose, produto, onConfirm }) {
  const [tipo, setTipo] = useState("e");
  const [quantidade, setQuantidade] = useState("");
  const [dataMov, setDataMov] = useState("");

  if (!isOpen || !produto) return null;

  const handleSubmit = () => {
    if (!quantidade || !dataMov) {
      alert("Preencha todos os campos");
      return;
    }

    onConfirm({
      tipo,
      quantidade: Number(quantidade),
      data_movimentacao: dataMov,
      produto
    });

    onClose();
  };

  return (
    <div className={estilo.modalOverlay}>
      <div className={estilo.modalContent}>
        <h2 className={estilo.modalTitle}>Movimentação de Estoque</h2>

        <p><strong>Produto:</strong> {produto.nome}</p>
        <p>Estoque atual: <strong>{produto.estoque_atual}</strong></p>

        <select
          className={estilo.modalInput}
          value={tipo}
          onChange={(e) => setTipo(e.target.value)}
        >
          <option value="e">Entrada</option>
          <option value="s">Saída</option>
        </select>

        <input
          type="number"
          placeholder="Quantidade"
          className={estilo.modalInput}
          value={quantidade}
          onChange={(e) => setQuantidade(e.target.value)}
        />

        <input
          type="date"
          placeholder="Data Movimentação"
          className={estilo.modalInput}
          value={dataMov}
          onChange={(e) => setDataMov(e.target.value)}
        />

        <div className={estilo.modalButtons}>
          <button className={estilo.cancelButton} onClick={onClose}>Cancelar</button>
          <button className={estilo.saveButton} onClick={handleSubmit}>Confirmar</button>
        </div>
      </div>
    </div>
  );
}

function ModalAdicionarProduto({ isOpen, onClose, onSave, editingData }) {
  const [form, setForm] = useState({
    nome: "",
    categoria: "",
    descricao: "",
    tensao: "",
    dimensoes: "",
    resolucao: "",
    armazenamento: "",
    conectividade: "",
    estoque_atual: "",
    estoque_minimo: ""
  });

  useEffect(() => {
    if (editingData) {
      setForm(editingData);
    }
  }, [editingData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    onSave(form);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={estilo.modalOverlay}>
      <div className={estilo.modalContent}>
        <h2 className={estilo.modalTitle}>
          {editingData ? "Editar Produto" : "Cadastrar Produto"}
        </h2>

        <div className={estilo.modalForm}>

          <input
            name="nome"
            className={estilo.modalInput}
            placeholder="Nome"
            value={form.nome}
            onChange={handleChange}
          />

          <select
            name="categoria"
            className={estilo.modalInput}
            value={form.categoria}
            onChange={handleChange}
          >
            <option value="" disabled>Selecione a categoria</option>
            <option value="smartphone">SmartPhone</option>
            <option value="notebook">Notebook</option>
            <option value="smart_tv">Smart TV</option>
          </select>

          <input name="descricao" value={form.descricao} className={estilo.modalInput} placeholder="Descrição" onChange={handleChange} />
          <input name="tensao" value={form.tensao} className={estilo.modalInput} placeholder="Tensão" onChange={handleChange} />
          <input name="dimensoes" value={form.dimensoes} className={estilo.modalInput} placeholder="Dimensões" onChange={handleChange} />
          <input name="resolucao" value={form.resolucao} className={estilo.modalInput} placeholder="Resolução" onChange={handleChange} />
          <input name="armazenamento" value={form.armazenamento} className={estilo.modalInput} placeholder="Armazenamento" onChange={handleChange} />
          <input name="conectividade" value={form.conectividade} className={estilo.modalInput} placeholder="Conectividade" onChange={handleChange} />

          <input name="estoque_atual" value={form.estoque_atual} className={estilo.modalInput} type="number" placeholder="Estoque Atual" onChange={handleChange} />
          <input name="estoque_minimo" value={form.estoque_minimo} className={estilo.modalInput} type="number" placeholder="Estoque Mínimo" onChange={handleChange} />
        </div>

        <div className={estilo.modalButtons}>
          <button onClick={onClose} className={estilo.cancelButton}>Cancelar</button>
          <button onClick={handleSubmit} className={estilo.saveButton}>
            {editingData ? "Atualizar" : "Salvar"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Estoque() {
  const [searchTerm, setSearchTerm] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [reloadTable, setReloadTable] = useState(false);
  const [editingData, setEditingData] = useState(null);
  const [movModalOpen, setMovModalOpen] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [produtos, setProdutos] = useState([]);


  const handleEdit = (produto) => {
    setEditingData(produto);
    setModalOpen(true);
  };

  useEffect(() => {
    const carregarProdutos = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("http://127.0.0.1:8000/api/produtos/", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProdutos(response.data);

        const estoqueBaixo = response.data.filter(p => Number(p.estoque_atual) < 5);
        if (estoqueBaixo.length > 0) {
          alert("Atenção! Alguns produtos estão com estoque abaixo de 5 e precisam de reposição.");
        }

      } catch (error) {
        console.error(error);
      }
    };

    carregarProdutos();
  }, [reloadTable]);


  const registrarMovimentacao = async ({ tipo, quantidade, produto, data_movimentacao }) => {
    try {
      const token = localStorage.getItem("token");

      // Registrar movimentação com a DATA do modal
      await axios.post(
        "http://127.0.0.1:8000/api/movimentacoes/",
        {
          produto: produto.id,
          usuario: 1,
          tipo,
          quantidade,
          data_movimentacao
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Atualizar estoque
      const novoEstoque =
        tipo === "e"
          ? produto.estoque_atual + quantidade
          : produto.estoque_atual - quantidade;

      await axios.patch(
        `http://127.0.0.1:8000/api/produtos/${produto.id}/`,
        { estoque_atual: novoEstoque },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setReloadTable(prev => !prev);
      alert("Movimentação registrada!");
    } catch (error) {
      console.error(error);
      alert("Erro ao movimentar estoque");
    }
  };

  const salvarProduto = async (data) => {
    try {
      const token = localStorage.getItem("token");

      if (editingData) {
        await axios.put(`http://127.0.0.1:8000/api/produtos/${editingData.id}/`, data, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setEditingData(null);
      } else {
        await axios.post("http://127.0.0.1:8000/api/produtos/", data, {
          headers: { Authorization: `Bearer ${token}` }
        });
      }

      setReloadTable(prev => !prev);

    } catch (error) {
      console.error("Erro ao salvar produto:", error);
    }
  };


  return (
    <>
      <Header />
      <main className={estilo.container}>

        <ModalAdicionarProduto
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSave={salvarProduto}
          editingData={editingData}
        />

        <ModalMovimentacao
          isOpen={movModalOpen}
          onClose={() => setMovModalOpen(false)}
          produto={produtoSelecionado}
          onConfirm={registrarMovimentacao}
        />


        <div className={estilo.headerWrapper}>
          <div className={estilo.headerTexts}>
            <h2 className={estilo.headerTitle}>Controle de Estoque</h2>
            <p className={estilo.headerSubtitle}>Gerencie todos os produtos do seu estoque</p>
          </div>

          <button
            className={estilo.addButton}
            onClick={() => setModalOpen(true)}
          >
            <Plus className={estilo.addButtonIcon} />
            Adicionar Produto
          </button>
        </div>

        {/* Tabela */}
        <div className={estilo.tableWrapper}>
          <div className={estilo.tableHeader}>
            <h3 className={estilo.tableTitle}>Produtos em Estoque</h3>

            <div className={estilo.searchContainer}>
              <Search className={estilo.searchIcon} />
              <input
                type="text"
                placeholder="Buscar produtos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={estilo.searchInput}
              />
            </div>
          </div>

          <TabelaProdutos
            searchTerm={searchTerm}
            reload={reloadTable}
            onEdit={handleEdit}
            abrirMovimentacao={(produto) => {
              setProdutoSelecionado(produto);
              setMovModalOpen(true);
            }}
            produtos={produtos}
          />

        </div>
      </main>
    </>
  );
}

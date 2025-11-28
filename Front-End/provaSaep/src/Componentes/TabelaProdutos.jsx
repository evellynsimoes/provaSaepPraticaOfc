import React, { useState } from "react";
import { Edit, Trash2, MoreVertical } from "lucide-react";
import estilo from "./TabelaProdutos.module.css";

const products = [
  { id: 1, name: 'iPhone 15 Pro Max', category: 'Smartphone', brand: 'Apple', stock: 45, price: 8999.00, status: 'Em Estoque' },
  { id: 2, name: 'Samsung Galaxy S24 Ultra', category: 'Smartphone', brand: 'Samsung', stock: 12, price: 7499.00, status: 'Estoque Baixo' },
  { id: 3, name: 'MacBook Pro 16"', category: 'Notebook', brand: 'Apple', stock: 28, price: 15999.00, status: 'Em Estoque' },
  { id: 4, name: 'Dell XPS 15', category: 'Notebook', brand: 'Dell', stock: 35, price: 9999.00, status: 'Em Estoque' },
  { id: 5, name: 'LG OLED C3 65"', category: 'Smart TV', brand: 'LG', stock: 8, price: 6999.00, status: 'Estoque Baixo' },
  { id: 6, name: 'Samsung QLED 55"', category: 'Smart TV', brand: 'Samsung', stock: 22, price: 4999.00, status: 'Em Estoque' },
  { id: 7, name: 'Xiaomi 13 Pro', category: 'Smartphone', brand: 'Xiaomi', stock: 0, price: 4299.00, status: 'Sem Estoque' },
  { id: 8, name: 'Lenovo ThinkPad X1', category: 'Notebook', brand: 'Lenovo', stock: 18, price: 8499.00, status: 'Em Estoque' },
  { id: 9, name: 'Sony Bravia XR 75"', category: 'Smart TV', brand: 'Sony', stock: 5, price: 12999.00, status: 'Estoque Baixo' },
  { id: 10, name: 'OnePlus 12', category: 'Smartphone', brand: 'OnePlus', stock: 31, price: 3999.00, status: 'Em Estoque' },
];

export default function TabelaProdutos({ searchTerm }) {
  const [selectedProducts, setSelectedProducts] = useState([]);

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusClass = (status) => {
    if (status === "Em Estoque") return estilo.statusEmEstoque;
    if (status === "Estoque Baixo") return estilo.statusBaixo;
    if (status === "Sem Estoque") return estilo.statusSem;
    return estilo.statusPadrao;
  };

  return (
    <div className={estilo.tabelaWrapper}>
      <table className={estilo.tabela}>
        <thead className={estilo.cabecalho}>
          <tr>
            <th className={estilo.colunaCabecalho}>
              <input type="checkbox" className={estilo.checkbox} />
            </th>
            <th className={estilo.colunaCabecalho}>Produto</th>
            <th className={estilo.colunaCabecalho}>Categoria</th>
            <th className={estilo.colunaCabecalho}>Marca</th>
            <th className={estilo.colunaCabecalho}>Estoque</th>
            <th className={estilo.colunaCabecalho}>Preço</th>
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
                  className={estilo.checkbox}
                />
              </td>

              <td className={estilo.coluna}>{product.name}</td>
              <td className={estilo.coluna}>{product.category}</td>
              <td className={estilo.coluna}>{product.brand}</td>

              <td className={estilo.coluna}>
                {product.stock} un.
              </td>

              <td className={estilo.coluna}>
                R$ {product.price.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
              </td>

              <td className={estilo.coluna}>
                <span className={`${estilo.statusTag} ${getStatusClass(product.status)}`}>
                  {product.status}
                </span>
              </td>

              <td className={estilo.coluna}>
                <div className={estilo.acoes}>
                  <button className={estilo.botaoEditar}>
                    <Edit size={16} />
                  </button>
                  <button className={estilo.botaoExcluir}>
                    <Trash2 size={16} />
                  </button>
                  <button className={estilo.botaoMenu}>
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

import { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import TabelaProdutos from '../../Componentes/TabelaProdutos';
import estilo from './Estoque.module.css';

export function Estoque() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <main className={estilo.container}>

      {/* Page Header */}
      <div className={estilo.headerWrapper}>
        <div className={estilo.headerTexts}>
          <h2 className={estilo.headerTitle}>Controle de Estoque</h2>
          <p className={estilo.headerSubtitle}>Gerencie todos os produtos do seu estoque</p>
        </div>

        <button className={estilo.addButton}>
          <Plus className={estilo.addButtonIcon} />
          Adicionar Produto
        </button>
      </div>

      {/* Products Table */}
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

        <TabelaProdutos searchTerm={searchTerm} />
      </div>
    </main>
  );
}

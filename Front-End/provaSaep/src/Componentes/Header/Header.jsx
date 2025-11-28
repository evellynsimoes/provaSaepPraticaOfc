import { Package, User, LogOut, Home, ClipboardList } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import estilo from './Header.module.css';

export function Header({ currentPage, setCurrentPage }) {
  const [menuUsuarioAberto, setMenuUsuarioAberto] = useState(false);
  const referenciaMenu = useRef(null);

  useEffect(() => {
    function fecharAoClicarFora(evento) {
      if (
        referenciaMenu.current &&
        !referenciaMenu.current.contains(evento.target)
      ) {
        setMenuUsuarioAberto(false);
      }
    }

    document.addEventListener('mousedown', fecharAoClicarFora);
    return () =>
      document.removeEventListener('mousedown', fecharAoClicarFora);
  }, []);

  return (
    <header className={estilo.headerFundo}>
      <div className={estilo.headerContainer}>
        <div className={estilo.headerConteudo}>
          
          <div className={estilo.areaIdentidade}>
            <div className={estilo.caixaIconePrincipal}>
              <Package className={estilo.iconePrincipal} />
            </div>
            <div>
              <h1 className={estilo.tituloSistema}>Controle de Estoque</h1>
              <p className={estilo.subtituloSistema}>Gestão de Eletrônicos</p>
            </div>
          </div>

          {/* Navegação e usuário */}
          <div className={estilo.areaDireita}>
            
            {/* Botões de navegação */}
            <nav className={estilo.navContainer}>
              <button
                onClick={() => setCurrentPage('home')}
                className={`${estilo.navBotao} ${
                  currentPage === 'home' ? estilo.navBotaoAtivo : ''
                }`}
              >
                <Home className={estilo.iconeNav} />
                Home
              </button>

              <button
                onClick={() => setCurrentPage('inventory')}
                className={`${estilo.navBotao} ${
                  currentPage === 'inventory' ? estilo.navBotaoAtivo : ''
                }`}
              >
                <ClipboardList className={estilo.iconeNav} />
                Controle de Estoque
              </button>
            </nav>

            {/* Dropdown do usuário */}
            <div className={estilo.areaUsuario} ref={referenciaMenu}>
              <button
                onClick={() => setMenuUsuarioAberto(!menuUsuarioAberto)}
                className={estilo.botaoUsuario}
              >
                <User className={estilo.iconeUsuario} />
              </button>

              {menuUsuarioAberto && (
                <div className={estilo.dropdownUsuario}>
                  <button
                    onClick={() => {
                      alert('Saindo do sistema...');
                      setMenuUsuarioAberto(false);
                    }}
                  >
                    <LogOut className={estilo.iconeLogout} />
                    Sair
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

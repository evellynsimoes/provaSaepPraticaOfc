import { Package, User, LogOut, Home, ClipboardList } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import estilo from './Header.module.css';
import { Link, useLocation, useNavigate } from 'react-router-dom'


export function Header({ currentPage, setCurrentPage }) {
  const [menuUsuarioAberto, setMenuUsuarioAberto] = useState(false);
  const referenciaMenu = useRef(null);
  const [nomeUsuario, setNomeUsuario] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    const nome = localStorage.getItem("username");
    if (nome) setNomeUsuario(nome);
  }, []);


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
              <Link to="/">
                <button
                  onClick={() => setCurrentPage('home')}
                  className={`${estilo.navBotao} ${currentPage === 'home' ? estilo.navBotaoAtivo : ''
                    }`}
                >
                  <Home className={estilo.iconeNav} />
                  Home
                </button>
              </Link>

              <Link to="/estoque">
                <button
                  onClick={() => setCurrentPage('inventory')}
                  className={`${estilo.navBotao} ${currentPage === 'inventory' ? estilo.navBotaoAtivo : ''
                    }`}
                >
                  <ClipboardList className={estilo.iconeNav} />
                  Controle de Estoque
                </button>
              </Link>
            </nav>

            {/* Dropdown do usuário */}
            <div className={estilo.areaUsuario} ref={referenciaMenu}>
              <div className={estilo.nomeUsuario}>
                Olá, {nomeUsuario}!
              </div>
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
                      localStorage.removeItem("token");
                      localStorage.removeItem("refresh_token");
                      localStorage.removeItem("userRole");
                      localStorage.removeItem("username");

                      setMenuUsuarioAberto(false);

                      navigate("/login");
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

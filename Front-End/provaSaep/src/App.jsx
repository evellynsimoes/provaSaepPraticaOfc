import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { PrimeReactProvider } from 'primereact/api';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

import { Login } from './Pages/Login/Login.jsx'
import { Home } from './Pages/Home.jsx';
import { Estoque } from './Pages/Estoque/estoque.jsx';
import ProtectedRoute from './Componentes/ProtectedRoute.jsx';

function App(){
  return(
    <PrimeReactProvider>
      <Router>
        <Routes>
          <Route path="/" element={<ProtectedRoute><Home/></ProtectedRoute>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/estoque" element={<ProtectedRoute><Estoque/></ProtectedRoute>}/>
        </Routes>
      </Router>
    </PrimeReactProvider>
  )
}

export default App;
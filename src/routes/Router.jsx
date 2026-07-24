import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import ScrollTop from '../components/layout/ScrollTop'
import Home from '../pages/Home'
import Clube from '../pages/Clube'
import Historia from '../pages/clube/Historia'
import Atividades from '../pages/clube/Atividades'
import Ambientes from '../pages/clube/Ambientes'
import Esportes from '../pages/Esportes'
import Noticias from '../pages/Noticias'
import Contato from '../pages/Contato'

function Router() {
  return (
    <BrowserRouter>
      <ScrollTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/clube" element={<Clube />} />
          <Route path="/clube/historia" element={<Historia />} />
          <Route path="/clube/atividades" element={<Atividades />} />
          <Route path="/clube/ambientes" element={<Ambientes />} />
          <Route path="/esportes" element={<Esportes />} />
          <Route path="/noticias" element={<Noticias />} />
          <Route path="/contato" element={<Contato />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default Router

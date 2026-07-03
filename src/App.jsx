import { Routes, Route } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop'
import Landing from './pages/Landing'
import Precios from './pages/Precios'
import Acceso from './pages/Acceso'
import Checkout from './pages/Checkout'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import CrearContenido from './pages/CrearContenido'
import Editor from './pages/Editor'
import Biblioteca from './pages/Biblioteca'
import Facturacion from './pages/Facturacion'
import Configuracion from './pages/Configuracion'
import Ayuda from './pages/Ayuda'
import RecuperarContrasena from './pages/RecuperarContrasena'
import VerificarCorreo from './pages/VerificarCorreo'
import NotFound from './pages/NotFound'
import SinConexion from './pages/SinConexion'
import StyleGuide from './pages/StyleGuide'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/precios" element={<Precios />} />
        <Route path="/acceso" element={<Acceso />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/crear" element={<CrearContenido />} />
        <Route path="/editor" element={<Editor />} />
        <Route path="/biblioteca" element={<Biblioteca />} />
        <Route path="/facturacion" element={<Facturacion />} />
        <Route path="/configuracion" element={<Configuracion />} />
        <Route path="/ayuda" element={<Ayuda />} />
        <Route path="/recuperar-contrasena" element={<RecuperarContrasena />} />
        <Route path="/verificar-correo" element={<VerificarCorreo />} />
        <Route path="/sin-conexion" element={<SinConexion />} />
        <Route path="/style-guide" element={<StyleGuide />} />
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App

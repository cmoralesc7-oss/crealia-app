import { useNavigate } from 'react-router-dom'
import SystemState from '../components/SystemState'

export default function SinConexion() {
  const navigate = useNavigate()
  return <SystemState screen="offline" onPrimary={() => window.location.reload()} onSecondary={() => navigate('/ayuda')} />
}

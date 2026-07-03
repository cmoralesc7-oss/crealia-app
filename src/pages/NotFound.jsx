import { useNavigate } from 'react-router-dom'
import SystemState from '../components/SystemState'

export default function NotFound() {
  const navigate = useNavigate()
  return <SystemState screen="404" onPrimary={() => navigate('/')} onSecondary={() => navigate('/ayuda')} />
}

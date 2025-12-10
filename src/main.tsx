import { createRoot } from 'react-dom/client'
import './index.css'
import AppRouter from './routes'
import { AuthProvider } from './contexts/AuthContext'

createRoot(document.getElementById('root')!).render(
  <AuthProvider>
    <AppRouter />
  </AuthProvider>,
)

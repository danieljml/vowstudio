import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ToastProvider } from './context/ToastContext'
import { AuthProvider } from './context/AuthContext'
import { InvitationProvider } from './context/InvitationContext'
import './styles/variables.css'
import './styles/global.css'

const rootEl = document.getElementById('root')
if (!rootEl) throw new Error('No se encontró el contenedor #root')

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ToastProvider>
        <AuthProvider>
          <InvitationProvider>
            <App />
          </InvitationProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  </React.StrictMode>,
)

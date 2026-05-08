import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/globals.css'
import { Toaster } from 'react-hot-toast'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Toaster 
      position="top-right"
      toastOptions={{
        className: 'glass-card text-white border-nebula-border/50',
        style: {
          background: 'rgba(13, 20, 40, 0.9)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(30, 45, 82, 0.5)',
          color: '#fff',
        },
      }}
    />
  </React.StrictMode>,
)

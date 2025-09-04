import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TransProvider } from './context/TransContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
<TransProvider>
    <App />
  </TransProvider>,
  </StrictMode>,
)

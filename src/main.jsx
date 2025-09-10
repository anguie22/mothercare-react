import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ModaNiñas from './pages/ModaNiñas'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ModaNiñas />
  </StrictMode>,
)

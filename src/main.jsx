import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ModaNiñas from './pages/ModaNiñas'
import ModaNiños from './pages/ModaNiños'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ModaNiñas />
    <ModaNiños />
  </StrictMode>,
)

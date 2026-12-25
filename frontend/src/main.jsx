import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/Home.css'
import './styles/About.css'
import './styles/Contact.css'
import './styles/Projects.css'
import './styles/Certifications.css'
import './styles/Skills.css'
import './styles/Recommendation.css'
import './styles/tailwind.css'
import './styles/theme.css'
import './styles/responsive.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
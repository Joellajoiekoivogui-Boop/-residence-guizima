import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>

// Page écrite d'avance : React reprend ce qui est déjà affiché. Sinon, il dessine tout.
if (root.dataset.page === (location.pathname.replace(/\/+$/, '') || '/')) hydrateRoot(root, app)
else createRoot(root).render(app)

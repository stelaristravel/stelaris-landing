import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import { AppRoutes } from './AppRoutes.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>
)

// Production pages are prerendered (scripts/prerender.mjs): hydrate the HTML that is already there,
// so the hero paints before the JavaScript arrives. Hydrate only when that HTML is for this URL
// (a host may answer /privacy with the home page as an SPA fallback); otherwise, and in dev,
// render from scratch.
const path = window.location.pathname.replace(/\/+$/, '') || '/'
if (root.dataset.prerendered === path) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}

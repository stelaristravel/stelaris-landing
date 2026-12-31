import { Route, Routes } from 'react-router'
import App from './App.tsx'
import LegalPage from './pages/Legal.tsx'
import { ROUTES } from './lib/links'

/** Every route of the site. Shared by the browser entry (main.tsx) and the prerender (entry-server.tsx). */
export function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.home} element={<App />} />
      <Route path={ROUTES.terms} element={<LegalPage page="terms" />} />
      <Route path={ROUTES.privacy} element={<LegalPage page="privacy" />} />
      <Route path={ROUTES.cookies} element={<LegalPage page="cookies" />} />
    </Routes>
  )
}

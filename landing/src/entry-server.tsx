import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { AppRoutes } from './AppRoutes.tsx'

// Page titles for the prerendered legal pages.
export { brand, legal } from './content/copy'

/** Build-time only: renders one route to HTML for scripts/prerender.mjs. */
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}

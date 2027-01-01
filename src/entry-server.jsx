import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// No Suspense or data loading, so renderToString is enough for the build-time prerender
// (https://react.dev/reference/react-dom/server/renderToString).
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

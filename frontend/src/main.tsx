import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'

const queryClient = new QueryClient()
const root_el = document.getElementById('root')

if (!root_el) {
  document.body.innerHTML = '<div style="color: red; padding: 20px;">Error: Root element not found</div>'
} else {
  try {
    const App = (await import('./App.tsx')).default
    const root = createRoot(root_el)
    
    root.render(
      <StrictMode>
        <QueryClientProvider client={queryClient}>
          <App />
        </QueryClientProvider>
      </StrictMode>,
    )
  } catch (error: any) {
    console.error('Fatal error:', error)
    root_el.innerHTML = `<div style="color: red; padding: 20px; white-space: pre-wrap; font-family: monospace;">Error loading app:<br/>${error?.message || error}</div>`
  }
}

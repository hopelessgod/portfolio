import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@/shared/styles/global.css'
import '@/shared/i18n'

import { App } from './App'
import { supportsRefraction } from './shared/ui'

if (supportsRefraction()) document.documentElement.dataset['glass'] = 'refract'

const root = document.getElementById('root')
if (!root) throw new Error('Root element #root is missing in index.html')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

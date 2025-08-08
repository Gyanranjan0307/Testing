import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/ubuntu-sans/400.css'
import '@fontsource/ubuntu-sans/500.css'
import '@fontsource/ubuntu-sans/600.css'
import '@fontsource/ubuntu-sans/700.css'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <BrowserRouter basename="/genius-claim-client-code">
    <DndProvider backend={HTML5Backend}>
      <App />
    </DndProvider>
    </BrowserRouter>
  </StrictMode>,
)

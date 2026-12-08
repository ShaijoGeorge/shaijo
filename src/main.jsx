import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// While the new portfolio is being built. To restore the old site,
// import App from './App.jsx' and render <App /> instead.
import Maintenance from './Maintenance.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Maintenance />
  </StrictMode>,
)

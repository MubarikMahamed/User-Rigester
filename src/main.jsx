import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import UserRegister from './UserRegister.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
{/*     <App />
 */}    <UserRegister />
  </StrictMode>,
)

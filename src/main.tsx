import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

document.documentElement.style.setProperty(
  '--manifesto-background-image',
  `url("${import.meta.env.BASE_URL}assets/40c44.png")`,
)

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

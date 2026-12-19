import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { CartProvider } from './context/cart-context'
import { CatalogProvider } from './context/catalog-context'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <CartProvider>
        <CatalogProvider>
          <App />
        </CatalogProvider>
      </CartProvider>
    </BrowserRouter>
  </React.StrictMode>,
)

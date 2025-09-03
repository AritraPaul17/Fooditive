import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { UserContextProvider } from './contexts/UserContext.jsx'
import { ToastContainer } from 'react-toastify'
import { CartContextProvider } from './contexts/CartContext.jsx'
import { PageContextProvider } from './contexts/PageContext.jsx'
import { AdminFoodContextProvider } from './contexts/AdminFoodContext.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <UserContextProvider>
      <CartContextProvider>
        <PageContextProvider>
          <AdminFoodContextProvider>
            <App />
          </AdminFoodContextProvider>
        </PageContextProvider>
      </CartContextProvider>
      <ToastContainer />
    </UserContextProvider>
  </BrowserRouter>,
)

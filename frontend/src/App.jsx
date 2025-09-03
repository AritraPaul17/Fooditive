import { useContext, useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

// file import
import ProtectedRoute from './route/ProtectedRoute';
import './App.css'
import Login from './pages/Login'
import Signup from './pages/Signup'
import HomePage from './pages/HomePage'
import MainLoader from './helpers/MainLoader'
import { UserContext } from './contexts/UserContext'
import CartPage from './pages/CartPage'
import Profile from './pages/Profile'
import Logout from './components/Logout'
import { PageContext } from './contexts/PageContext'
import Navbar from './components/Navbar'
import Admin from './pages/Admin'
import Addfood from './admin_component/Addfood'
import Searchfood from './admin_component/Searchfood'
import Allfood from './admin_component/Allfood'
import { CartContext } from './contexts/CartContext'
import Orders from './admin_component/Orders'
import Delivered from './admin_component/Delivered'
import TypeFood from './components/TypeFood'
import CategoryFood from './components/CategoryFood'
import SearchedFood from './components/SearchedFood'


function App() {

  const { authUser, isCheckingAuth, getUser, getUserOrders } = useContext(UserContext);
  const { getCartItem } = useContext(CartContext);
  const { showLogout } = useContext(PageContext);

  useEffect(() => {
    getUser();
    getCartItem();
    getUserOrders()
  }, [])

  if (isCheckingAuth && !authUser) {
    return (
      <>
        <div className='h-screen w-screen'><MainLoader /></div>
      </>
    )
  }

  return (
    <>
      {showLogout && <Logout />}
      <header className='h-20'><Navbar /></header>
      <main className='h-[calc(100vh-5rem)] w-full'>
        <Routes className='h-full w-full'>
          <Route path='/' exact element={<HomePage />}></Route>
          <Route path='/search/:query' exact element={<SearchedFood />}></Route>
          <Route path='/search/type/:query' exact element={<TypeFood />}></Route>
          <Route path='/search/category/:query' exact element={<CategoryFood />}></Route>
          <Route path='/login' exact element={!authUser ? <Login /> : <Navigate to='/' />}></Route>
          <Route path='/signup' exact element={!authUser ? <Signup /> : <Navigate to='/' />}></Route>
          {/* <Route path='/cart' exact element={authUser ? <CartPage /> : <Navigate to='/login' />}></Route> */}
          <Route
            path='/cart'
            exact
            element={
              <ProtectedRoute>
                <CartPage />
              </ProtectedRoute>
            }
          />
          <Route
            path='/profile'
            exact
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path='/admin/*'
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          >
            <Route path='' element={<Allfood />} />
            <Route path='addproduct' element={<Addfood />} />
            <Route path='searchproduct' element={<Searchfood />} />
            <Route path='orders' element={<Orders />} />
            <Route path='delivered' element={<Delivered />} />
          </Route>
        </Routes>
      </main>

    </>
  )
}

export default App

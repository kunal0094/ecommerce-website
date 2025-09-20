import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Shop from './components/Shop.jsx'
import ShopCategories from './components/ShopCategories.jsx'
import Product from './components/Product.jsx'
import Cart from './components/Cart.jsx'
import LoginSignUp from './components/LoginSignUp.jsx'
import men from "./assets/banner.jpg"
import women from "./assets/women_banner.avif"
import kid from "./assets/kids_banner.jpg"
import ShopContextProvider from './Context/ShopContext.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { path: '/', element: <Shop /> },
      { path: '/men', element: <ShopCategories banner={men} category="men" /> },
      { path: '/women', element: <ShopCategories banner={women} category="women" /> },
      { path: '/kid', element: <ShopCategories banner={kid} category="kid" /> },
      { path: '/product/:productId', element: <Product /> },
      { path: '/cart', element: <Cart /> },
      { path: '/login', element: <LoginSignUp /> },
    ],
  },
])

const root = createRoot(document.getElementById('root'))

root.render(
  <ShopContextProvider>
    <RouterProvider router={router} />
  </ShopContextProvider>
)

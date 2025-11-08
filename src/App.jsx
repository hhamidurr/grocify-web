
import Dairy from './comnents/Dairy/Dairy'
import Home from './comnents/Home/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import SeaFood from './comnents/SeaFood/SeaFood'
import AllProducts from './comnents/AllProducts/AllProducts'
import Layout from './comnents/Layout/Layout'
import Fruits from './comnents/Fruits/Fruits'

const App = () => {

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [

        {
          path: '/',
          element: <Home />
        },

        {
          path: '/fruits',
          element: <Fruits />
        },

        {
          path: '/dairy',
          element: <Dairy />
        },

        {
          path: '/seafood',
          element: <SeaFood />
        },

        {
          path: '/allProducts',
          element: <AllProducts />
        },
      ]
    },

  ])
  return <RouterProvider router={router} />
}

export default App

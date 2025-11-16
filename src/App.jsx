import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/Layout'
import Home from './components/Home'

import AllProducts from './components/AllProducts'
import Dairy from './components/Dairy'
import Fruits from './components/Fruits'
import SeaFood from './components/SeaFood'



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

import React from 'react'
import { uploadCateg } from '../temp/uploadCateg'
import { Products } from './Pages/Products'
import { Home } from './Pages/Home'
import { Login } from './Pages/Login'

import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from './Components/Layout'
import { AddProduct } from './Pages/AddProduct'
import { UserProfile } from './Components/UserProfile'
const myRouter = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        children: [
            { index: true, element: <Home /> },
            { path: 'products', element: <Products /> },
            { path: 'login', element: <Login /> },
                    { path: 'add-product', element: <AddProduct /> },
                    {path: 'profile', element:<UserProfile/>}
        ]
    }
])

const App = () => {
  return (
    <div>
      
    <RouterProvider  router={myRouter}/>
    </div>
  )
}

export default App
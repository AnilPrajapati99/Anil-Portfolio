import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppLayout } from './Components/Layout/AppLayout'
import './App.css'

import { Home } from './Pages/Home'
import { Projects } from './Pages/Projects'
import { ErrorPage } from './Pages/ErrorPage'


const App=()=> {

  const route =createBrowserRouter([
    {
      path:'/',
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
      path:'/',
      element:<Home/>,
    },
    {
      path:'projects',
      element:<Projects/>
    },
      ]
    } 
  ]
  ) 

  return (
    <RouterProvider router={route}></RouterProvider>
  )
}

export default App

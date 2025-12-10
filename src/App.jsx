import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppLayout } from './Components/Layout/AppLayout'
import { Home } from './Pages/Home'
import { Projects } from './Pages/Projects'
import { ErrorPage } from './Pages/ErrorPage'
import './App.css'
import { Allblog} from './Pages/Allblog'
import  BlogDetail  from './Pages/BlogDetail'
import ProjectsDet from './Pages/ProjectsDet'
// import { Blogpost } from './Components/Ui/Blogpost/Blogpost'


const App=()=> {

  const route =createBrowserRouter([
    {
      path:'/',
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
     index:true,
      element:<Home/>,
    },
    {
      path:'projects',
      element:<Projects/>
    },
    {
      path:'projects/:name',
      element:<ProjectsDet/>
    },
    {
      path:'blog',
      element:<Allblog/>
    },
    {
      path:'blog/:id',
      element:<BlogDetail/>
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

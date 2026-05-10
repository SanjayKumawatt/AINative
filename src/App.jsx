import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import Platform from './Pages/Platform'
import PlatformDetail from './Pages/PlatformDetails'
import SolutionsDetail from './Pages/SolutionDetails'
import Solutions from './Pages/Solutions'
import Docs from './Pages/Docs'
import About from './Pages/About'
import RequestAccess from './Pages/Contact'
// import RequestAccess from './Pages/request-access'

const App = () => {

  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        }, 
        {
          path:"/platform",
          element:<Platform/>
        }, 
        {
          path:"/platform/:slug",
          element:<PlatformDetail/>
        }, 
        {
          path:"/solutions",
          element:<Solutions/>
        }, 
        {
          path:"/solutions/:slug",
          element:<SolutionsDetail/>
        }, 
        {
          path:"/docs",
          element:<Docs/>
        }, 
        {
          path:"/about",
          element:<About/>
        }, 
        {
          path:"/request-access",
          element:<RequestAccess/>
        }, 
        
      ]
    }
  ])
  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App
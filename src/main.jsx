import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import Main from './layout/Main';
import Home from './layout/Home';
import Login from './Pages/Login';
import Register from './Pages/Register';
import AuthProvider from './layout/AuthProvider';
import AdventureDetails from './Pages/AdventureDetails';

const router=createBrowserRouter([
  {
    path:'/',
    element:<Main></Main>,
    children:[
      {
        path:'/',
        element:<Home></Home>
      },
      {
        path:'login',
        element:<Login></Login>
      },
      {
        path:'register',
        element:<Register></Register>
      },
      {
        path:'/adventure/:id',
        element:<AdventureDetails></AdventureDetails>,
        loader:async()=>{
          const res= await fetch('/AdventureDetails .json')
          const data=await res.json()
          return data;
        }
      }
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
     <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
   
  </StrictMode>,
)

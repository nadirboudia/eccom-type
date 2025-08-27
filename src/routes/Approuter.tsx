import Mainlayout from '../components/layout/Layoutmain/Mainlayout.module'
import Home from '../pages/Home'
import Aboutus from '../pages/Aboutus'
import Categories from '../pages/Categories'
import Product from '../pages/Product'
import Login from '../pages/Login'
import Logout from '../pages/Logout'
import Error from '../pages/Error'
import {  createBrowserRouter, RouterProvider } from 'react-router-dom';

function Approuter() {
    const router = createBrowserRouter([
   {
      path:"/",
      element:<Mainlayout/>,
      errorElement:<Error/>,
      children: [
      
         {index:true, element:<Home/>},
         {path:"aboutus", element:<Aboutus/>},
         {path:"categories", element:<Categories/>},
         {  path:"product/:prefix",
             element:<Product/>,
            loader:({params})=>{

               if(typeof params.prefix !== "string" || !/^[a-z]+$/.test(params.prefix)){
                  throw new Response("Not Found", {status:400, statusText:"Invalid product prefix"})
               }
               return true;
            }
            
         },
         {path:'login', element:<Login/>},
         {path:'logout', element:<Logout/>},
      ],
   }
])
  return  <RouterProvider router={router}/>  
}

export default Approuter

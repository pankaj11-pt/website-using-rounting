import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
 import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Layout from './Layout';
import Home from './components/home/Home';
import About from './components/about/About';
import Contact from './components/contact/Contact';
import User from './components/user/User';

const router = createBrowserRouter([
  {
    path:'/',element:<Layout/>,
    children:[
      {
        path:'',element:<Home/>
      },
      {
        path:'about',element:<About/>
      },
      {
        path:'contact',element:<Contact/>
      },
      {
        path:'user/:userid', element:<User/>
      }

    ]
  }
])

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   <RouterProvider router={router}/>
  </React.StrictMode>
);

 
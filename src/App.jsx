import React, { lazy } from 'react'
import {createRoutesFromElements, createBrowserRouter, Route, RouterProvider} from 'react-router-dom'
import Home from './Pages/Home'
import AboutUs from './Pages/AboutUs'
import Contact from './Pages/Contact'
import Carrer from './Pages/Carrer'
import Layout from './layout/layout'
import SignIn from './Pages/SignIn'



const App = () => {
  console.log("hello");
  const router=createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<Layout/>}>
        <Route index element={<Home />} />
        <Route path='about' element={<AboutUs />} />
        <Route path='contact' element={<Contact />} />
        <Route path='carrer' element={<Carrer />} />
        <Route path='signin' element={<SignIn />} />
      </Route>
    )
  )


  return (
    // <div>
    //   <NavBar />
    //   <Routes>
    //     <Route path='/' element={<Home />} />
    //     <Route path='/about' element={<AboutUs />} />
    //     <Route path='/contact' element={<Contact />} />
    //     <Route path='/carrer' element={<Carrer />} />
    //   </Routes>
    // </div>
    <RouterProvider router={router} />
   
  )
}

export default App
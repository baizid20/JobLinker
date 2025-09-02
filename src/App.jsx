import React from 'react'
import Header from './Navbar/Header'
import { Outlet } from 'react-router'
const App = () => {
  return (
    <>
     <Header></Header> 
     <Outlet/>
    </>
  )
}

export default App


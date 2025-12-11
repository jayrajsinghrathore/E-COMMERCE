import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Registration from './pages/Registration'
import Home from './pages/Home'
import Login from './pages/Login'

function App() {
  return (
   <>
    <Routes>
        <Route path='/signup' element={<Registration/>}/>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>


    </Routes>
   </>
  )
}

export default App

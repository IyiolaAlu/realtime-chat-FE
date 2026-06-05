import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Client from './pages/Client'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Logout from './components/Logout'

const App = () => {
  return (
    <>
    <Logout/>
    <Routes>
      <Route path='client' element={<Client/>}/>
      <Route path='signup' element={<Signup/>}/>
      <Route path='login' element={<Login/>}/>
    </Routes>
    </>
  )
}

export default App
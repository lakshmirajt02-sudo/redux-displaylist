import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Users from './pages/Users'
import Contact from './pages/Contact'
import Fruits from './pages/Fruits'


const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path = "/" element = {<Home/>}/>
        <Route path = "/users" element = {<Users/>}/>
        <Route path = "/contact" element = {<Contact/>}/>
        <Route path = "/fruit" element = {<Fruits/>}/>
      </Routes>

    </div>
  )
}

export default App
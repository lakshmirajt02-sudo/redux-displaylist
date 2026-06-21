import React from 'react'
import "./Navbar.css"
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <ul>
          <li><Link to = {"/"} style={{textDecoration:"none", color:"beige"}}>Home</Link></li>
          <li><Link to = {"/users"} style={{textDecoration:"none", color:"beige"}}>Users</Link></li>
          <li><Link to = {"/contact"} style={{textDecoration:"none", color:"beige"}}>Contact</Link></li>
          <li><Link to = {"/fruit"} style={{textDecoration:"none", color:"beige"}}>Fruits</Link></li>
        </ul>
    </div>
  )
}

export default Navbar
import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function NavBar() {
  return (
    <div style={{display:"flex", padding:"10px 5px", justifyContent:"right" }}>
    <NavLink to="/About" className='btn btn-danger ms-5'>About</NavLink>
    <br/>
    <NavLink to="/" className='btn btn-info ms-5'>Home</NavLink>
    <br />
    <NavLink to="/contact" className='btn btn-success ms-5'>Contact</NavLink>
    <NavLink to="/login" className='btn btn-success ms-5'>Login</NavLink>

    



    </div>
  )
}

export default NavBar
import React from 'react'
import { Link, useLocation } from 'react-router-dom'

function About() {
  const location=useLocation();
  console.log(location);
  return (
    <div>
        <h1>About us</h1>
        <p>This is About Page For Our Awesome App</p>
        <p>And Here We Are Learning</p>
        <Link to='/'>Go to Home</Link>
        <Link to="/user/anil"  className='btn btn-info ms-5'>Anil</Link>
        <Link to="/user/peter" className='btn btn-info ms-5'>Peter</Link>
    </div>
  )
}

export default About
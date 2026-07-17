import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function CntactUs() {

  /* Nested Routing means Route k under Route */

  /* yaha pe company or channel dono isse k sth h  */
  return (
    <div>
      
        <h1>This is Contact Us page</h1>
        <h3>Here we have some Resources</h3>
        <Link to="company" className='btn btn-secondary'>Company</Link>
        <Link to="channel" className='btn btn-primary'>Channel</Link>
        <Outlet></Outlet>

        

    </div>
  )
}

export default CntactUs
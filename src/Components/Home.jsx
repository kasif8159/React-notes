import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Home() {
  const navigate=useNavigate()
  let x=true
  function navigateToPage(url){
    navigate(url)
  // x ? navigate("/about") : navigate("/filter")    /* 3 tarika se navigate kr skte h 1st: onclick me he directly navigate krdege ,2nd: function call kr k or 3rd: function me parameter (url) ko pass kr k*/
  // if(x){
  //   navigate("/about")
  // } else{
  //   navigate("/filter")
  // }
}
  return (
    <div>
        <h1>Home Page</h1>
        <p>This is Home Page For Our Awesome App</p>
        <p>And Here We Are Learning</p>
        <Link to='/about'>Go to About</Link> <br />
        <button onClick={()=>navigateToPage("/about")}>Go To About</button> <br />
        <button onClick={()=>navigateToPage("/filter")}>Go to Filter</button>
    </div>
  )
}

export default Home
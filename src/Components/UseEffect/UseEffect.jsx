import React, { useEffect, useState } from 'react'






function UseEffect() {

  const [click, setClick] = useState('User');
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('useEffect is called');
  }, [count])

  return (
    <div>
      <h1 style={{ color: '#89AA28' }}>Learning UseEffect</h1>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>count</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <br />
      <br />
      <button onClick={() => setClick("User")} style={{ backgroundColor: "green", color: "white", padding: '5px', width: '10%', borderRadius: '5px' }}>user</button>
      <button onClick={() => setClick("Post")} style={{ backgroundColor: "green", color: "white", padding: '5px', width: '10%', borderRadius: '5px' }}>post</button>
      <button onClick={() => setClick("ID")} style={{ backgroundColor: "green", color: "white", padding: '5px', width: '10%', borderRadius: '5px' }}>id</button>
      <h1>{click} is clicked</h1>

    </div>
  )
}

export default UseEffect

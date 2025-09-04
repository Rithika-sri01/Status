import React, { useState } from 'react'

function Condtion() {
    const[num, setNum]= useState(0);
  return (
    <div>
        <h1>Number:{num}</h1>
        <h2>{num%2===0?'Even ': 'odd'}</h2>
      <button onClick={()=>setNum(num+1) }>Increment</button>
    </div>
  )
}

export default Condtion

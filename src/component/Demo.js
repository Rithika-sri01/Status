import React, { useEffect, useState } from 'react'

function Demo() {
     const[name, setName]= useState('');
     useEffect( ()=>{
        const saved = localStorage.getItem('name');
        if(saved) setName(saved);
     },[]
    )

     const handleChange =(e)=>{
        setName(e.target.value);
        //get name from value and store in local wed browser
        localStorage.setItem('name',e.target.value);
     }
  return (
    <div>
      <input type='text' placeholder='Enter Your Name' value={name } onChange={handleChange} />
      <p>Hello,{name || 'Stranger'}</p>
    </div>
  )
}

export default Demo

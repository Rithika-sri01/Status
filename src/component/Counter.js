import React, { useState } from 'react'
import myImage from '../images/brinjal.jpg'

function Counter() 
{
    // Syntax for state
    const[count, setCount] = useState(0);
 
  //Increment Function
  //const increment = () =>{
   // setcount(count + 1);
//}

 // const decrement =() =>{
   // if(count>0)
   // setcount(count - 1);
  //}
  return (
     <div class="row">
        <div class="col-md-4">
            <div class="card">
                <center><img src={myImage} alt='BIR'/></center>
                <div class="card-body">
                    <h5 class="card-tittle">BRINJAL</h5>
                    <h5>PRICE:₹30</h5>
                    <button style={{borderRadius:'round'}} onClick={()=>{if(count>0){setCount(count - 1)}}}>-</button>
      <from>
        <input style={{width:'30px'}} type='number' value={count}/>
      </from>
      <button style={{borderRadius:'round'}} onClick={()=> setCount(count + 1)}>+</button>
                    
                </div>
            </div>
        </div>
  </div>
 
  )
}

export default Counter

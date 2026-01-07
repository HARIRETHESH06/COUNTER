import React, { useState } from 'react'
import teddy from './Images/teddy.jpg'
function Counter() {
    const[count,setCount]=useState(1);
// const decrement=()=>{
//     if(count>0)
//     {
//     setCount(count -1 );
// }}
// const increment=()=>{
//     setCount(count+1 );
//     }
  return (
    <div className='container-fluid'>
      <div  style={{
        display:'flex',
        marginLeft:'auto',
        paddingTop: 10,
      }}>
      <div className="container py-5">
              <div className="row">
                <div className="col-md-1">
                  <img src={teddy} alt='' style={{width:'100px'}}></img>
                </div>
                <div className="col-md-5">
                  <p style={{
                    color: '#000000ff', fontSize: '9px', marginTop: '40px',
                    marginLeft: '5px', fontWeight: 500,display:'flex'
                  }}>
                  Toytales Soft Toy Teddy Bear Height 40 cm (Colour & Design May Vary)....  Delivery by Wed Aug 13 </p>
                  <p style={{
                    textAlign: 'justify', fontWeight: 500, paddingRight: '5%',
                    fontSize: '17px', marginTop: '10px', marginLeft: '35px'
                  }}></p>
                
          <button onClick={()=>{if(count>0){setCount(count-1)}}} style={{marginRight:6, paddingTop:'2px'}}>-</button>
         <input style={{width:'50px' }} type='number' value={count} /> 
        <button onClick={()=>setCount(count+1)} style={{padding:2 }}>+</button> 
      </div>
      </div>
      </div>
      </div>
      </div>
  )
}
export default Counter
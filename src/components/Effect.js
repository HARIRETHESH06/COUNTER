import React, { useEffect, useState } from 'react'
import '../App.css';
function Effect() {

    const[name,setName]=useState('');
    useEffect(()=>{
        const saved=localStorage.getItem('name');
        if(saved) setName(saved);
    },[]
);
    const handleChange =(e)=>{
        setName(e.target.value);
        localStorage.setItem('name',e.target.value)
    }
  return (
    <div className='name'>
      <input type='text' placeholder='Enter You Name' value={name} onChange={handleChange} /> 
      <p style={{color:'chocolate'}}> Hello,{name || 'Stranger'}</p>

      </div>
  )
}
export default Effect
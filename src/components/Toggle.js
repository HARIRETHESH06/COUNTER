import React, { useState } from 'react'

function Toggle() {
    const [isDark,setDark]=useState(false);
  return (
    <div style={{
        backgroundColor: isDark?'#222':'#fff',
        color:isDark?'#fff':'#222',
        height:'100vh',
        textAlign:'center',
        paddingTop:'50px'
    }}>
        <h2>{isDark? 'Dark Theme': 'White Theme'}</h2>
      <button onClick={()=>setDark(!isDark)}>Toggle</button>
    </div>
  )
}
export default Toggle

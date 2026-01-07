import React, { useState } from 'react';
import myImage from '../components/Images/teddy.jpg';

function Project() {
 const[cart, setCart] = useState(0);

  return (
    <div className="container" style={{ paddingTop: '100px' }}>
      <div className="row" style={{ border: '1px solid black', padding: '20px' }}>
        
        {/* Image */}
        <div className="col-md-4 text-center">
          <img src={myImage} alt="T-shirt" width="250px" height="200px" />
        </div>
        
        {/* Text */}
        <div className="col-md-8">
          <h4>Lovely Teddy Bear</h4>
          <p><strong>Price:</strong> ₹499</p>
          <p>
            <strong>Sizes:</strong> S | M | L | XL | XXL<br />
            <strong>Colors:</strong> Black | White | Blue | Red | Custom<br />
            <strong>Material:</strong> Premium Quality Cotton<br />
            
          </p>
          <button onClick={()=>setCart(cart+1)} className="btn btn-success">Add</button>
          <input type='number' value={cart} style={{width:'50px'}}/>
          <button onClick={()=>{if(cart>0){setCart(cart-1)}}} className="btn btn-danger">Remove</button>
        </div>

      </div>
    </div>
    
  );
}

export default Project;
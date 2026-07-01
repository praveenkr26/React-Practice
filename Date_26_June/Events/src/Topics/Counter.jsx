import React from "react";
import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  return (
    <div className="counter">
        <button onClick={()=> setCount(count+1)} >inc +</button>
      <h1 >
        {count} 
      </h1>
        <button onClick={()=> setCount(count-1)} >dec -</button> 
    </div>
  );
};

export default Counter;

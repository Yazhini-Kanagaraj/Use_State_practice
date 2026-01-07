import React, { useState } from 'react'

function Counter() {
    //creating a state value for storing the values
    const [count,setCount] = useState(0);

    const increment=() =>
    {
        setCount(count+1);
    };

    const decrement=() =>
    {
        if(count>0)
        setCount(count-1);
    };
  return (

    <div>
    <button onClick={increment}> Increment + </button>
         <h2>Count: {count}</h2>
    <button onClick={decrement}> Decrement - </button>
    </div>
  )
}

export default Counter
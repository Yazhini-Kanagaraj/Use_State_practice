import React from 'react';      

function Toggle({ isLoggedIn, setIsLoggedIn }) {
  return (
    <div>
        <button onClick={()=>setIsLoggedIn(!isLoggedIn)}>
           {isLoggedIn ? "Logout" : "Login"}</button>
    </div>
  );
}

export default Toggle;
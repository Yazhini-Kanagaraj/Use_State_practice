import React, { useState } from 'react'
import Toggle from './Toggle';

function Login() {
    const [isLoggedIn,setIsLoggedIn]=useState(false);
  return (
    <div>
        {isLoggedIn ? "Welcome user🙏" : "Please Login 🔓"}
        <Toggle isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
    </div>
  );
}

export default Login;
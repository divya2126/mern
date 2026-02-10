import React from 'react'

const Login = () => {
  return (
    <div>
        <h1>Welcome to your account!!!</h1>
        
        <input type="username" placeholder="Enter your name"></input>
        <br/>
        <input type="password" placeholder="Enter your password"></input>
        <br/>
        <button>Submit</button>
    </div>
  )
}

export default Login
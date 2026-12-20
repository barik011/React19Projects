import React, { useState } from 'react'
import { useContext } from 'react';
import {UserContext} from '../context/UserContextProvider';

const Login = () => {
    const [username,setUsername]=useState('');
    const [password,setPassword]=useState('');
    
    const {setUser} = useContext(UserContext)

    const handleSubmit =(e)=>{
        debugger;
        e.preventDefault()

        const name = username.trim();
        const pass = password.trim();

        if(!username || !password){
            setUser(null)
            return 
        } 
        setUser({username:name,password:pass})
    }
  return (
    <div>
        <h2>Login User</h2>
        <input type='text' value={username} onChange={(e)=>setUsername(e.target.value)}  placeholder='Enter Unsername' />
        <input type='password' value={password} onChange={(e)=>setPassword(e.target.value)}  placeholder='Enter Password' />
        <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default Login
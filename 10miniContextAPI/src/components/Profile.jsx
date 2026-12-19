import React from 'react'
import { useContext } from 'react'
import UserContext from '../context/UserContext'

const Profile = () => {
    debugger;
    const {user}=useContext(UserContext);
    if(!user?.username) return <h1>Login</h1>

    return <h1>Welcome User</h1>
}

export default Profile
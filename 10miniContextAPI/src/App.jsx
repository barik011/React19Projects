import { useState } from 'react'
import './App.css'
import Login from './components/login'
import Profile from './components/profile'
import UserContextProvider from './context/UserContextProvider'

function App() {
  const [count, setCount] = useState(0)

  return (
    <UserContextProvider>
    <div>Project 10 About Cotext API</div>
    <Login />
    <Profile />
    </UserContextProvider>
  )
}

export default App

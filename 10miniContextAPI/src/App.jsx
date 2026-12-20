// import Login from './components/login'
// import Profile from './components/profile'
// import UserContextProvider from './context/UserContextProvider'

import { useEffect, useState } from "react"
import Card from "./components/Card"
import SwitchBtn from "./components/SwitchBtn"
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  debugger;
  const [themeMode,setThemeMode]=useState('light');

  const themeDark=()=>{
    setThemeMode('dark')
  }
  const themeLight=()=>{
    setThemeMode('light')
  }

  useEffect(()=>{
    document.querySelector('html').classList.remove('light','dark');
    document.querySelector('html').classList.add(themeMode)
  },[themeMode])

  return (
    // <UserContextProvider>
    // <div>Project 10 About Cotext API</div>
    // <Login />
    // <Profile />
    // </UserContextProvider>
    <ThemeProvider value={{themeMode,themeDark,themeLight}}>
      <div className="flex flex-wrap min-h-screen items-center">
        <div className="w-full">
          <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
            <SwitchBtn />
          </div>
          <div className="w-full max-w-sm mx-auto">
            <Card />
          </div>
        </div>
      </div>
    </ThemeProvider>

  )
}

export default App

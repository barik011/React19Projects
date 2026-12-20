
import React,{useEffect,useState} from 'react'
import './App.css'
import { ThemeProvider } from './context/theme'
import SwitchBtn from './components/SwitchBtn'
import Card from './components/Card'

function App() {

    const [themeMode,SetThemeMode]=useState('light')

    const lightMode=()=>{
        SetThemeMode('light')
    }
    const darkMode=()=>{
        SetThemeMode('dark')
    }

    useEffect(()=>{
        debugger;
        document.querySelector('html').classList.remove('light','dark')
        document.querySelector('html').classList.add(themeMode)
    },[themeMode])

  return (
    <ThemeProvider value={{themeMode, lightMode, darkMode}}>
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

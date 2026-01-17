import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import NavBar from './Components/NavBar'
import MainContent from './Components/MainContent'
import Post from './Components/Post'
import Footer from './Components/Footer'
//import './App.css'

function App() {
 
  return (
    <div>
        
        <NavBar />

        <MainContent />

        <Post />

        <Footer />

     
       </div>
  )
}

export default App

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ChatBot from 'react-chatbotify'



function App() {

 

  return (
    <>
    <ChatBot
    settings={{
      chatHistory:{
        disabled:true
      },
      general:{
        showFooter:false
      },
     
    }}
     flow={{
      start:{
        message:"hello how are you!",
        path:"step2"  
      },
      step2:{
        options:["java","python","tailwind"],
        path:(p)=>p.userInput
      },
      java:{
        message:"this is java",
        path:"end"
      },
      python:{
      message:"this is python",
      path:"end"
      },
      tailwind:{
        message:"this is talwind",
        path:"end"
      },
      end:{
        message:"meet again!"
      }
    }}/> 
    </>
  )
}

export default App

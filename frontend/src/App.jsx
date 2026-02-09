import { useEffect, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { connectWs } from './ws'

function App() {
  const [count, setCount] = useState(0)
  const [userName, setuserName] = useState('')
  const [showNamePopup, setshowNamePopup] = useState(true)
  const [inputName, setInputName] = useState('')
  const [messages,setMessages] = useState([])
  const [text,setText] = useState("");
  let socket = useRef(null)

  let createRoom = () => {
    socket.current.emit('joinRoom',userName)
  }

  useEffect(() => {
    socket.current = connectWs()
    socket.current.on("roomNotice",(userName) => {
      console.log(`${userName} joined the group!`)
    })

    socket.current.on("chatMessage",(message) => {
      console.log("message is",message)
      setMessages(prev => [...prev,message])
    })

    return () => {
    socket.current.disconnect()
  }
  }, [])

  return (
    <>
      <div className='min-h-80 w-2xl p-10 border border-gray-400 shadow-xl rounded-md mx-auto mt-20'>
        <label htmlFor="username"
        className='text-gray-600 '
        >Enter Username:</label>
        <input type="text"   id='username'
        placeholder='username'
        className='border-gray-600 border w-60 indent-1 ml-4 mt-2 rounded-md'
        onChange={(e) => {setuserName(e.currentTarget.value)}}
        />
        <div className='mt-10 text-right px-20'>
          <button
          className='bg-gray-700 px-3 py-1 rounded-md text-white'
          onClick={() => {createRoom()}}
          >Create</button>
        </div>

        <div className='p-4 border-blue-400 rounded-md shadow mx-auto w-125'>
          {
          messages.map((message) => {
            return <div className='p-1 border border-gray-400 rounded-md mt-2'>{message}</div>
          })
          
          }
          <div className='mt-10'>
            <input type="text" onChange={(e) => {setText(e.currentTarget.value)}} 
            className='border-gray-600 border w-60 indent-1 ml-4 mt-2 rounded-md'
            />
            <button
            className='bg-gray-700 px-3 py-1 rounded-md text-white ml-4'
            onClick={(e) => {socket.current.emit("chatMessage",text)}}
            >send</button>
          </div>
        </div>
        
      </div>
    </>
  )
}

export default App

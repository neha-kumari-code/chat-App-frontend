
import { useEffect, useRef, useState } from 'react'
import './App.css'

function App() {
  const [messages,setMessages]=useState([])
  const [val,setVal]=useState("")
  const [ws,setWs]=useState()
  // @ts-ignore
  const inputRef=useRef()
  // @ts-ignore
  const bottomRef=useRef()
  const handleMsg=()=>{
    const message={
      text:val,
      sender:'me'
    }
    // @ts-ignore
    setMessages(m=>[...m,message])
    // @ts-ignore
    ws.send(JSON.stringify({
      type:"chat",
      payload:{
        message:val
      }
    }))
    setVal("")
  }
  useEffect(()=>{
    // @ts-ignore
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  },[messages])
  useEffect(()=>{
    const ws=new WebSocket('ws://localhost:8080')
    // @ts-ignore
    setWs(ws)
    ws.onmessage=(event)=>{
      // @ts-ignore
      setMessages(m=>[...m,{text:event.data,sender:'other'}])
    }
    ws.onopen=()=>{
      ws.send(JSON.stringify({
        type:"join",
        payload:{
          roomId:"red"
        }
      }))
    }
     return()=>{
    ws.close()
  }
  },[])
  return (
    <div className='h-screen bg-gray-200 flex flex-col justify-between'>
      <div className='flex-1 overflow-y-auto'>
        <div className='flex flex-col gap-1 p-2'>
          {
            messages.map((msg,i)=>(
              // @ts-ignore
              <div key={i} className={` flex ${msg.sender === "me" ? "justify-end" : "justify-start"}`}>
                <div className={` rounded border border-gray-400 h-fit w-fit p-2
        ${msg.sender === "me"
          ? "bg-green-500 text-white"
          : "bg-red-400 text-black"}
      `}>      
                  {msg.text}
                </div>
              </div>
            ))
          }
          <div ref={bottomRef}/>
        </div>
        </div>
        <div className='w-full flex justify-between shadow rounded gap-1 p-2'>
          <input onChange={(e)=>setVal(e.target.value)} value={val} type="text" name="" id="" className='w-[87%] rounded border border-gray-500 h-10 p-2' placeholder='write text here' />
          <button onClick={handleMsg} className='text-xl w-[15%] border border-gray-400 rounded'>send message</button>
        </div>
    </div>
  )
}

export default App

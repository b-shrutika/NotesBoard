import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])

  const submithandler = (e) => {
    e.preventDefault();
    const copyTask = [...task];

    copyTask.push({ title, details });
    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx)=>{
    const copyTask = [...task];

    copyTask.splice(idx,1)
    setTask(copyTask)
    
  }

  return (
    <div className='h-screen lg:flex bg-[url("https://i.pinimg.com/736x/a1/0a/7d/a10a7d0da0720dd8cc51208103c5344c.jpg")] opacity-90 text-white'>
      <form onSubmit={(e) => {
        submithandler(e)
      }} className='flex gap-4 flex-col lg:w-1/2 p-10 items-start '>

        <h1 className='text-4xl font-bold'>Add Notes</h1>

        <input
          type="text"
          placeholder='Enter Task Heading'
          className='px-5 py-2 w-full border-2 rounded font-medium outline-none'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
          }}
        />

        <textarea
          type="text"
          className='px-5 py-2 w-full border-2 rounded h-32 font-medium outline-none'
          placeholder='Write Details here'
          value={details}
          onChange={(e) => {
            setDetails(e.target.value)
          }}
        />

        <button className='bg-white w-full font-medium text-black rounded px-5 py-2 active:bg-blue-200 outline-none'>Add Notes</button>
      </form>
      <div className='flex flex-wrap lg:w-1/2 bg-gray-600 p-10 lg:border-l-2 bg-[url("https://i.pinimg.com/vwebp/736x/25/db/a2/25dba23106ec16c7b210a3dc2e7e7fe7.webp")]'>

        <h1 className='text-4xl font-bold'>Recent Notes</h1>

        <div className='flex flex-wrap gap-5 mt-10 overflow-auto items-start h-full justify-start'>
          {task.map(function (elem, idx) {
            return <div key={idx} className='h-52 w-40 flex justify-between flex-col pt-9 px-4 pb-3 relative bg-cover items-start rounded-2xl bg-[url("https://i.pinimg.com/vwebp/736x/35/84/45/3584456031cb20259ed24fc17ad9194a.webp")] text-black p-4 '> 
            <div>
              <h3 className='leading-tight text-lg font-bold wrap-break-word'>{elem.title}</h3>
            <p className='mt-2 leading-tight text-sm font-medium text-gray-600 break-words'>{elem.details}</p>
            </div>
            <button onClick={()=>{
              deleteNote(idx)
            }} className='w-full cursor-pointer active:scale-95 bg-red-500 text-white py-1 text-xs rounded font-bold'>Delete</button>
            </div>
          })}

        </div>
      </div>
    </div>
  )
}

export default App

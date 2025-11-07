import React, { useState } from 'react'

function App() {

  const [color, setcolor] = useState("")
  return (
    <div className='w-full h-screen duration-200'
    style={{backgroundColor: color}}
    >      

    <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
      <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3
      py-2 rounded-3xl'>
        <button onClick={()=> setcolor("red")}
        className='outline-none px-4 rounded-3xl shadow-lg'
        style={{backgroundColor: "red", cursor: "pointer"}}
        >Red</button>
        <button onClick={()=> setcolor("Green")}
        className='outline-none px-4 rounded-3xl shadow-lg'
        style={{backgroundColor: "green", cursor: "pointer"}}
        >Green</button>
        <button onClick={()=> setcolor("Blue")}
        className='outline-none px-4 rounded-3xl shadow-lg'
        style={{backgroundColor: "Blue", cursor: "pointer"}}
        >Blue</button>
        <button onClick={()=> setcolor("Yellow")}
        className='outline-none px-4 rounded-3xl shadow-lg'
        style={{backgroundColor: "Yellow", cursor: "pointer"}}
        >Yellow</button>
        <button onClick={()=> setcolor("Black")}
        className='outline-none px-4 rounded-3xl shadow-lg'
        style={{backgroundColor: "Black", cursor: "pointer"}}
        >Black</button>
        <button onClick={()=> setcolor("Violet")}
        className='outline-none px-4 rounded-3xl shadow-lg'
        style={{backgroundColor: "Violet", cursor: "pointer"}}
        >Violet</button>
        <button onClick={()=> setcolor("Orange")}
        className='outline-none px-4 rounded-3xl shadow-lg'
        style={{backgroundColor: "Orange", cursor: "pointer"}}
        >Orange</button>
        <button onClick={()=> setcolor("Purple")}
        className='outline-none px-4 rounded-3xl shadow-lg'
        style={{backgroundColor: "Purple", cursor: "pointer"}}
        >Purple</button>
        <button onClick={()=> setcolor("Pink")}
        className='outline-none px-4 rounded-3xl shadow-lg'
        style={{backgroundColor: "Pink", cursor: "pointer"}}
        >Pink</button>
        {/* <button onClick={()=> setcolor("White")}
        className='outline-none px-4 rounded-3xl shadow-lg'
        style={{backgroundColor: "white", cursor: "pointer"}}
        >White</button> */}
        
        </div>
    </div>
    </div>
  )
}

export default App

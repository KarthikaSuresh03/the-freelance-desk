import { useState } from 'react'
import './App.css'

function App() {
  return (
    // This div creates a full-height, white container
    // and perfectly centers its content.
    <div className="
      grid
      min-h-screen
      place-items-center
      bg-white
    ">
      
      {/* This div just tells the text inside to be centered */}
      <div className="text-center">

        {/* The Main Headline */}
        <h1 className="
          text-4xl
          font-bold
          text-black
        ">
          The Freelance Desk
        </h1>

        {/* The Sub-headline */}
        <p className="
          mt-2
          text-lg
          text-gray-700
        ">
          Your new workspace is coming soon...
        </p>

      </div>
    </div>
  )
}

export default App
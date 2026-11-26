"use client"
import React from 'react'

const ButtonComponent = () => {
  return (
    <button className="inline-block px-4 py-2 bg-blue-600 text-white font-medium rounded hover:bg-blue-700 transition-colors" onClick={() => alert("hello")}>
      Click Me
    </button>
  )
}

export default ButtonComponent

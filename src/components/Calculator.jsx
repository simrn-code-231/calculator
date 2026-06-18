import React, { useState } from 'react'

function Calculator() {

  const [input, setInput] = useState("")

  const handleClick = (value) => {
    setInput((prev) => prev + value)
  }

  const handleClear = () => {
    setInput("")
  }

  const handleDelete = () => {
    setInput((prev) => prev.slice(0, -1))
  }

  const handleEqual = () => {
    try {
      setInput(eval(input).toString())
    } catch {
      setInput("Error")
    }
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-900">

      <div className="bg-gray-800 p-5 rounded-2xl shadow-2xl w-80">

        {/* Display */}
        <input
          type="text"
          value={input}
          readOnly
          className="w-full h-16 mb-4 text-right text-2xl px-3 rounded-lg bg-gray-900 text-white outline-none"
        />

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-3">

          <button onClick={handleClear} className="bg-red-500 p-3 rounded-lg text-white">C</button>
          <button onClick={handleDelete} className="bg-yellow-500 p-3 rounded-lg text-white">DEL</button>
          <button onClick={() => handleClick('%')} className="bg-orange-400 p-3 rounded-lg text-white">%</button>
          <button onClick={() => handleClick('/')} className="bg-orange-400 p-3 rounded-lg text-white">/</button>

          <button onClick={() => handleClick('7')} className="bg-gray-700 p-3 rounded-lg text-white hover:bg-gray-600">7</button>
          <button onClick={() => handleClick('8')} className="bg-gray-700 p-3 rounded-lg text-white hover:bg-gray-600">8</button>
          <button onClick={() => handleClick('9')} className="bg-gray-700 p-3 rounded-lg text-white hover:bg-gray-600">9</button>
          <button onClick={() => handleClick('*')} className="bg-orange-400 p-3 rounded-lg text-white">*</button>

          <button onClick={() => handleClick('4')} className="bg-gray-700 p-3 rounded-lg text-white hover:bg-gray-600">4</button>
          <button onClick={() => handleClick('5')} className="bg-gray-700 p-3 rounded-lg text-white hover:bg-gray-600">5</button>
          <button onClick={() => handleClick('6')} className="bg-gray-700 p-3 rounded-lg text-white hover:bg-gray-600">6</button>
          <button onClick={() => handleClick('-')} className="bg-orange-400 p-3 rounded-lg text-white">-</button>

          <button onClick={() => handleClick('1')} className="bg-gray-700 p-3 rounded-lg text-white hover:bg-gray-600">1</button>
          <button onClick={() => handleClick('2')} className="bg-gray-700 p-3 rounded-lg text-white hover:bg-gray-600">2</button>
          <button onClick={() => handleClick('3')} className="bg-gray-700 p-3 rounded-lg text-white hover:bg-gray-600">3</button>
          <button onClick={() => handleClick('+')} className="bg-orange-400 p-3 rounded-lg text-white">+</button>

          <button onClick={() => handleClick('0')} className="bg-gray-700 p-3 rounded-lg text-white hover:bg-gray-600 col-span-2">0</button>
          <button onClick={() => handleClick('.')} className="bg-gray-700 p-3 rounded-lg text-white hover:bg-gray-600">.</button>
          <button onClick={handleEqual} className="bg-green-500 p-3 rounded-lg text-white">=</button>

        </div>
      </div>
    </div>
  )
}

export default Calculator
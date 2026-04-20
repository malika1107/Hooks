import React, { useRef } from 'react'

const InputControl = () => {
  const inputRef = useRef(null)

  const inputFocus_fn = () => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }

  const inputClear_fn = () => {
    if (inputRef.current) {
      inputRef.current.value = ""
      inputRef.current.focus()
    }
  }

  const handleFill = () => {
    if (inputRef.current) {
      inputRef.current.value = "Hello React"
      inputRef.current.focus()
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        placeholder="Введите текст"
        className="input"
      />

      <button onClick={inputFocus_fn}>Focus</button>
      <button onClick={inputClear_fn}>Clear</button>
      <button onClick={handleFill}>Fill Demo</button>
    </div>
  )
}

export default InputControl
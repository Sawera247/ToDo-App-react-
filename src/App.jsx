import React, { useEffect, useState } from 'react'
import './App.css'

const App = () => {

  const [todos, setTodos] = useState([])
  const [input, setInput] = useState("")

  useEffect(() => {
    console.log("Todo update:", todos)
  }, [todos])

  const addTodo = () => {
    if(input.trim() === "") return
    setTodos([...todos, { text: input, done: false }])
    setInput("")
  }

  const markTodo = (index) => {
    const newTodo = [...todos]
    newTodo[index].done = !newTodo[index].done
    setTodos(newTodo)
  }

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <>
      <nav>
        <h1>To Do List</h1>
      </nav>

      <div className="type">
        <input type="text" placeholder='Create your list' value={input} onChange={(e) => {setInput(e.target.value)}}/>
        <button onClick={addTodo}><i className="fa-solid fa-plus"></i></button>
      </div>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            <input type="checkbox" checked={todo.done} onChange={() => markTodo(index)}/>
            <span style={{ textDecoration: todo.done ? "line-through" : "none" }}>{todo.text}</span> 
            <button onClick={() => deleteTodo(index)}><i className="fa-solid fa-xmark"></i></button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default App
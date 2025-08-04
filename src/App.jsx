import "./styles.css"
import { useEffect, useState } from 'react'
import NewTodoForm from './NewTodoForm'
import TodoList from './TodoList'


const App = () => {
  const [todos, setTodos] = useState(()=>{
    const localValue = localStorage.getItem('ITEMS')
    if (localValue == null) return []
    return JSON.parse(localValue)
  })


  useEffect(()=>{
    localStorage.setItem("ITEMS", JSON.stringify(todos))
  }, [todos])

  function addTodo(title){
    setTodos(currentTodos =>{
      return [...currentTodos, 
        {id: crypto.randomUUID(),title, completed: false}]
    })
  }

  function toggletodo(id, completed){
    setTodos(currentTodos =>{
      return currentTodos.map(todo =>{
        if(todo.id === id){

          return {...todo, completed}
        }
        return todo
      })
    })
  }

  function deletetodo(id){
    setTodos(currentTodos=>{
      return currentTodos.filter(todo => todo.id !== id)
    })
  }
  
  return (
    <>
      <NewTodoForm onSubmit={addTodo} />
      <h1 className='header'>Todo list</h1>
      <TodoList todos={todos} toggletodo={toggletodo} deletetodo={deletetodo} />
    </>
  )
}

export default App

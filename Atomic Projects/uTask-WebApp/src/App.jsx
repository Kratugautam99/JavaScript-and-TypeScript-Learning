import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { FaEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { v4 as uuidv4 } from 'uuid';

function App() { 

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(true)

  useEffect(() => {
    let todoString = localStorage.getItem("todos")
    if(todoString){
      let todos = JSON.parse(localStorage.getItem("todos")) 
      setTodos(todos)
    }
  }, [])
  

  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }
  
  


  const handleEdit = (e, id)=>{ 
    let t = todos.filter(i=>i.id === id) 
    setTodo(t[0].todo)
    let newTodos = todos.filter(item=>{
      return item.id!==id
    }); 
    setTodos(newTodos) 
    saveToLS()
  }

  const handleDelete= (e, id)=>{  
    let newTodos = todos.filter(item=>{
      return item.id!==id
    }); 
    setTodos(newTodos) 
    saveToLS()
  }

  const handleAdd= ()=>{
    if(todo.length > 3) {
      setTodos([...todos, {id: uuidv4(), todo, isCompleted: false}])
      setTodo("") 
      saveToLS()
    }
  }
  
  const handleChange= (e)=>{ 
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => { 
    let id = e.target.name;  
    let index = todos.findIndex(item=>{
      return item.id === id;
    }) 
    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos)
    saveToLS()
  }
  

  return (
    <>
      <Navbar/> 
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 py-8">
        <div className="mx-3 md:container md:mx-auto my-5 rounded-2xl p-6 md:p-8 bg-white/10 backdrop-blur-lg shadow-2xl border border-white/20 md:w-[45%] lg:w-[40%]">
          
          {/* Header with gradient text */}
          <div className="text-center mb-8">
            <h1 className='font-bold text-4xl bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent'>
              ✨ TaskFlow ✨
            </h1>
            <p className='text-purple-200 mt-2 text-sm'>Manage your todos with style</p>
          </div>
          
          {/* Add Todo Section */}
          <div className="addTodo my-5 flex flex-col gap-4">
            <h2 className='text-xl font-semibold text-white flex items-center gap-2'>
              <span className="text-2xl">📝</span> Add a New Task
            </h2>
            <div className="flex gap-2">
              <input 
                onChange={handleChange} 
                value={todo} 
                type="text" 
                placeholder="What do you need to do?" 
                className='flex-1 rounded-xl px-5 py-3 bg-white/20 backdrop-blur text-white placeholder-purple-200 border border-white/30 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all'
              />
              <button 
                onClick={handleAdd} 
                disabled={todo.length <= 3} 
                className='bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:from-gray-500 disabled:to-gray-600 disabled:cursor-not-allowed px-6 py-3 rounded-xl font-semibold text-white transition-all duration-200 shadow-lg hover:shadow-xl'
              >
                ➕ Add
              </button>
            </div>
          </div>
          
          {/* Filter Toggle */}
          <div className="flex items-center my-6 p-3 bg-white/10 rounded-lg backdrop-blur-sm">
            <input 
              className='w-5 h-5 rounded border-purple-300 text-purple-600 focus:ring-purple-500 cursor-pointer' 
              id='show' 
              onChange={toggleFinished} 
              type="checkbox" 
              checked={showFinished} 
            /> 
            <label className='mx-3 text-purple-100 cursor-pointer select-none' htmlFor="show">
              Show completed tasks
            </label>
          </div>
          
          <div className='h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent w-full my-4'></div>
          
          {/* Todos List Header */}
          <div className="flex justify-between items-center mb-4">
            <h2 className='text-xl font-semibold text-white flex items-center gap-2'>
              <span className="text-2xl">📋</span> Your Tasks
              <span className="text-sm bg-white/20 px-2 py-1 rounded-full">
                {todos.filter(t => !t.isCompleted).length} active
              </span>
            </h2>
          </div>
          
          {/* Todos List */}
          <div className="todos space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {todos.length === 0 && (
              <div className='text-center py-12 text-purple-200'>
                <div className="text-6xl mb-3">🎉</div>
                <p>No tasks to display</p>
                <p className="text-sm mt-2">Add your first task above!</p>
              </div>
            )}
            
            {todos.map((item) => {
              return (showFinished || !item.isCompleted) && (
                <div key={item.id} className="group todo flex items-center justify-between p-3 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-all duration-200 border border-white/10 hover:border-purple-400/50">
                  <div className='flex items-center gap-4 flex-1'>
                    <input 
                      name={item.id} 
                      onChange={handleCheckbox} 
                      type="checkbox" 
                      checked={item.isCompleted} 
                      className='w-5 h-5 rounded border-purple-300 text-purple-600 focus:ring-purple-500 cursor-pointer'
                    />
                    <div className={`text-white font-medium transition-all ${item.isCompleted ? "line-through text-purple-300" : ""}`}>
                      {item.todo}
                    </div>
                  </div>
                  <div className="buttons flex gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-200">
                    <button 
                      onClick={(e) => handleEdit(e, item.id)} 
                      className='bg-indigo-500 hover:bg-indigo-600 p-2.5 rounded-lg text-white transition-all duration-200 shadow-md hover:shadow-lg'
                      title="Edit task"
                    >
                      <FaEdit size={14} />
                    </button>
                    <button 
                      onClick={(e) => handleDelete(e, item.id)} 
                      className='bg-pink-500 hover:bg-pink-600 p-2.5 rounded-lg text-white transition-all duration-200 shadow-md hover:shadow-lg'
                      title="Delete task"
                    >
                      <AiFillDelete size={14} />
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
          
          {/* Stats Footer */}
          {todos.length > 0 && (
            <div className="mt-6 pt-4 text-center text-purple-200 text-sm border-t border-white/10">
              {todos.filter(t => t.isCompleted).length} completed • {todos.filter(t => !t.isCompleted).length} pending
            </div>
          )}
        </div>
      </div>
      
      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(139, 92, 246, 0.5);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(139, 92, 246, 0.8);
        }
      `}</style>
    </>
  )
}

export default App
import { useEffect, useRef, useState } from "react";
import './Css/Todo.css'
import TodoItems from "./TodoItems.jsx";
let count = 0;
const Todo = () => {
    const [todo,setTodo] = useState([]);
    const [empty,setEmpty] = useState(false)
    const [place,setPlaceholder] = useState(false);
    const inputRef = useRef("");
    function Add(){
        if (inputRef.current.value === ""){
            setEmpty (true);
            setPlaceholder(true);
        }
        else{
            console.log(inputRef.current.value);
        setTodo([...todo,{no:count ++, text: inputRef.current.value, display: ""}]);
        inputRef.current.value = "";
        setEmpty(false);
        setPlaceholder(false)

        }
        

    }
    useEffect(()=>{
            setTimeout(() => {
                localStorage.setItem("todo", JSON.stringify(todo))
                
            }, 1000);
        },[todo])

        useEffect(()=>{
            const show = (JSON.parse(localStorage.getItem("todo")) || [])
            setTodo(show)
        },[])

  return (
    <div className='todo'>
        <h2 className="h2">To-Do List</h2>
        <div className="todoHeader">
            <input type="text"  ref={inputRef} placeholder={place? "Please add a task" : "Add a task"} className={empty?"empty": ""}/>
            <button onClick={Add}>Add</button>
        </div>

        <div className="todoItemsList">
            {todo.map((item,index)=>(
                <TodoItems key={index} setTodo={setTodo} no={item.no} text={item.text} display={item.display}/>

            ))}
            
        </div>
    </div>
  )
}

export default Todo
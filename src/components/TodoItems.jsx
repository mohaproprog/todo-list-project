import './Css/TodoItems.css'
import cross from './assets/cross.png'
import not_tick from './assets/not_tick.png'
import tick from './assets/tick.png'

const TodoItems = ({no,text,display,setTodo}) => {
    
    const underlineItem = (no)=>{
        const data = JSON.parse(localStorage.getItem("todo"));
        for (let i = 0; i < data.length; i++) {
            if (data[i].no === no){
                if (data[i].display ===""){
                    data[i].display = "line-through"
                }
                else{
                    data[i].display = "";
                }
                break;
            }
            
            
        
        
            
            
            
        }
        setTodo(data);

        
    }
    function deleteItem(no){
        const data = JSON.parse(localStorage.getItem("todo"));
        const dataFilter = data.filter((item)=>(
            item.no !== no

        ))

        // passing to set
        setTodo(dataFilter)


    }
    
  return (
    <div className='todoItem'>
        <div className="itemHeader" onClick={()=>underlineItem(no)}>
            {display===""? 
            <img src={not_tick} alt="" />:
            <img src={tick} alt="" />
            }
            <div className={display === "" ?"todoText":"line-through"}>{text}</div>
        </div>
        <div className='cross'>
            <img onClick={()=>deleteItem(no)} src={cross} alt="" />
        </div>

    </div>
  )
}

export default TodoItems
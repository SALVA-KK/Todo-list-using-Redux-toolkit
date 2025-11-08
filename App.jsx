import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { AddTask,DeleteTask,EditTask } from "./todoslice";
import { useState } from "react";

function App(){
  const dispatch = useDispatch();
  const Todos = useSelector((state)=>state.Todo)
  const [text,setText] = useState();
  const handleSubmit = (e)=>{
    e.preventDefault();
    if(text.trim()==''){
            return;
        }
    dispatch(AddTask(text));
    setText('')
    

  }
  return(
    <div>
      <form onSubmit={handleSubmit}>
        <input 
        type="text" 
        placeholder="Add Task"
        value={text}
        onChange={(e)=>setText(e.target.value)}
        />
        <button type="submit">ADD</button>
      </form>
      <ul>
        {Todos.map((t) => (
  <li key={t.id}>
    {t.text}
    <button onClick={() => dispatch(DeleteTask(t.id))}>DELETE</button>
    <button onClick={() => {
      const newText = prompt('Edit todo:', t.text);
      if (newText) dispatch(EditTask({ id: t.id, text: newText }));
    }}>EDIT</button>
  </li>
))}
      </ul>
    </div>
  )
}
export default App;
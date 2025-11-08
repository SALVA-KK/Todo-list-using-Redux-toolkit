import { createSlice } from "@reduxjs/toolkit";

const TodoSlice = createSlice({
    name:'Todo',
    initialState:[],
    reducers:{
        AddTask:(state,action)=>{
           state.push({id:Date.now(),text:action.payload})
        },
        DeleteTask:(state,action)=>{
            return state.filter((todo)=>todo.id!==action.payload)
            
        },
        EditTask:(state,action)=>{
            
            const {id,text} = action.payload
            const todo = state.find((t)=>t.id==id)
            if(todo)todo.text = text

           
        }
    }
})

export default TodoSlice.reducer;
export const{AddTask,DeleteTask,EditTask} = TodoSlice.actions;
import {useState} from 'react';
import {addtask} from "./actions"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
export default function Addtask(){
    const tasks=useSelector(state=>state.tasks)
    const [title,settitle]=useState("")
    const [description,setdescription]=useState("")
    const dispatch = useDispatch()
    const navigate=useNavigate()
    function addT(e){
        e.preventDefault()
        const id =tasks.length==0?0: tasks[tasks.length-1].id+1
        const task={id,title,description}
        dispatch(addtask(task))
        navigate("/")
    }
    return(
     <form onSubmit={addT}>
        <input type="text" placeholder="Title" onChange={(e)=>settitle(e.target.value)} />
        <input type="text" placeholder="Description" onChange={(e)=>setdescription(e.target.value)} />
        <button className="btn btn-warning">add</button>
       </form>
    )
}

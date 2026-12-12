import { useDispatch, useSelector } from "react-redux"
import { useNavigate, useParams } from "react-router-dom"
import { modifytask } from "./actions"
import { useState } from "react"

export default function Modifytask() {
    const {id} = useParams()

    const task = useSelector(state=>state.tasks.find((t)=>t.id==id))

    const [title,settitle] = useState(task.title)
    const [description,setdescription] = useState(task.description)

    const dispatch = useDispatch()
    const navigate = useNavigate()

    function modify(e) {
        e.preventDefault()

        const task = {
            id:Number(id),title,description
        }

        dispatch(modifytask(task))
        navigate("/")
    }

    return (
        <form className="form-group" onSubmit={modify}>
            <input
                className="form-control"
                type="text"
                value={title}
                onChange={(e)=>settitle(e.target.value)}
            />

            <input
                className="form-control"
                type="text"
                value={description}
                onChange={(e)=>setdescription(e.target.value)}
            />

            <button className="btn btn-secondary">update</button>
        </form>
    )
}
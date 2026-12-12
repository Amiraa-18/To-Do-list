import { useDispatch, useSelector } from "react-redux"
import { deletetask } from "./actions"
import { Link } from "react-router-dom"

export default function Tasks() {
    const tasks = useSelector(state=>state.tasks)
    const dispatch = useDispatch()

    return (
        <table className="table table-striped">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>title</th>
                    <th>description</th>
                    <th>actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    tasks.map((task)=>(
                        <tr key={task.id}>
                            <td>{task.id}</td>
                            <td>{task.title}</td>
                            <td>{task.description}</td>
                            <td>
                                <button className="btn btn-danger" onClick={()=>dispatch(deletetask(task.id))}>Delete</button>
                                <Link className="btn btn-success" to={`/modifytask/${task.id}`}>Update</Link>
                            </td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
    )
}
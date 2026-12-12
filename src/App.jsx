import {BrowserRouter,Routes,Route,Link} from "react-router-dom"
import Tasks from "./tasks"
import Addtask from "./addtask"
import Modifytask from "./Modifytask"
export default function App() {
  return (
    <BrowserRouter>
    <Link className="btn btn-primary" to={"/"}>Tasks</Link>
    <Link className="btn btn-primary" to={"/addtask"}>Add Task</Link>
    <Routes>
        <Route path="*" element={<h1>not found</h1>} />
        <Route path="/" element={<Tasks />} />
        <Route path="/addtask" element={<Addtask />}  />
        <Route path="/modifytask/:id" element={<Modifytask />}  />
    </Routes>
    </BrowserRouter>
  )
}

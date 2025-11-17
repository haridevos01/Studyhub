import { Link } from "react-router-dom";

export default function TaskItem(task,onToggle,onDelete){
    return(
        <li>
            <div>
                <input type="checkbox"
                checked ={!!task.completed}
                onChange={()=>onToggle(task.id)}/>
                <Link to={`/task/${task.id}`}
                className={task.completed ? "line-through text-gray-400":""}>
                    {task.text}
                </Link>
            </div>
            <button onClick={()=>onDelete(task.id)}
            className="px-2 py-1 border rounded text-sm">
                Delete
            </button>
        </li>
    )
}
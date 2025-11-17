import { useContext } from "react";
import { useNavigate, useParams } from "react-router-dom"
import { AppContext } from "../context/AppContext";

export default function TaskDetails(){
    const {id}=useParams();
    const {state,dispatch}=useContext(AppContext);
    const navigate=useNavigate();

    const task=state.tasks.find((t)=>t.id === Number(id));

    if(!task){
        return(
            <div>
                <h1>Task not found</h1>
                <p>This task might have been deleted</p>
            </div>
        )
    }
    
    const deleteTask=()=>{
        dispatch({type:"DELETE_TASK",payload:task.id});
        navigate("/tasks")
    };
    const toggleTask=()=>{
        dispatch({type:"TOGGLE_TASK",payload:task.id});
    }
    return(
       
        <div>
            <h1>
                Task Details
            </h1>
            <div>
                <p>
                    <strong>
                        ID:
                    </strong>{task.id}
                </p>
                <p><strong>Task:</strong>{task.text}</p>
                <p><strong>Status:</strong>{task.completed ? "completed":"not completed"}</p>
                <div >
                    <button onClick={toggleTask}>{task.completed ? "mark as incomplete":"mark as complete"}</button>
                    <button onClick={deleteTask}>Delete</button>
                </div>
            </div>
        </div>

    )
}
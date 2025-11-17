import { useParams,useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";


export default function NotEditor(){
    const {id} = useParams();
    const {state,dispatch}= useContext(AppContext);
    const navigate=useNavigate();

    const existingNote = state.notes.find((n)=>n.id === Number(id))
    const [text,setText]=useState(existingNote?.text || "")

   useEffect(() => {
      setText(existingNote?.text || "");
}, [existingNote]);

const saveNote = () => {
  dispatch({
    type: "UPDATE_NOTE",
    payload: { id: Number(id), text }
  });
  navigate("/notes");
};


     const deleteNote=()=>{
        dispatch({type:"DELETE_NOTE",payload:{id:Number(id)}})
        navigate("/notes")
    }

    if(!existingNote){
        return(
            <div>
                <h1>
                    Note not found
                </h1>
                <p>this note have been deleted</p>
            </div>
        )
    }

    return(
        <div>
            <h1>Edit Note</h1>
            <textarea value={text}
            onChange={(e)=>setText(e.target.value)}/>
            <div>
                <button onClick={saveNote}>Save note</button>
                <button onClick={deleteNote}>Delete note</button>
            </div>
        </div>
    )
}
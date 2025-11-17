import { Link } from "react-router-dom";

export default function NoteCard(note,onDelete){
    return(
        <div>
            <div>
                <Link to ={`/notes/${note.id}`}
                className="block w-full"> 
                <p className="whitespace-pre-wrap text-sm">
                    {note.text.slice(0,150)}...
                </p>

                </Link>

                <button onClick={()=> onDelete(note.id)}
                className="text-sm px-2 py-1 border rounded ml-2">
                    Delete
                </button>
            </div>
        </div>
    )
}
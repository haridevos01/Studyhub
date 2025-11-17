import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

export default function Notes() {
  const { state, dispatch } = useContext(AppContext);

  // Create a new note
  const createNote = () => {
    const id = Date.now();
    dispatch({
      type: "ADD_NOTE",
      payload: { id, text: "New Note..." }
    });
  };

  // Delete a note
  const deleteNote = (id) => {
    dispatch({ type: "DELETE_NOTE", payload: id });
  };

  return (
    <div className="max-w-4xl mx-auto p-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Notes
        </h1>

        <button
          onClick={createNote}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          New Note
        </button>
      </div>

      {/* Notes list */}
      <div className="space-y-4">
        {state.notes.length === 0 && (
          <p className="text-gray-500 dark:text-gray-400">No notes yet</p>
        )}

        {state.notes.map((note) => (
          <div
            key={note.id}
            className="p-4 border rounded-lg bg-white dark:bg-gray-900 shadow"
          >
            <div className="flex justify-between items-start">
              
              {/* NOTE LINK (FIXED) */}
              <Link
                to={`/notes/${note.id}`}
                className="text-lg font-semibold text-blue-600 dark:text-blue-400 underline"
              >
                Open Note
              </Link>

              <button
                onClick={() => deleteNote(note.id)}
                className="px-3 py-1 text-sm border rounded hover:bg-red-100 dark:hover:bg-red-900"
              >
                Delete
              </button>
            </div>

            {/* Note Preview */}
            <p className="mt-2 text-gray-700 dark:text-gray-300">
              {note.text.slice(0, 200)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

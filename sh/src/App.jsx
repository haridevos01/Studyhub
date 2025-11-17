import {Routes,Route} from "react-router-dom";
import { useContext } from "react";
import { AppContext } from "./context/AppContext";
import NavBar from "./components/NavBar";
import Dashboard from "./pages/Dashboard";
import TaskDetails from "./pages/TaskDetails";
import NoteEditor from "./pages/NoteEditor";
import Tasks from "./pages/Tasks";
import Notes from "./pages/Notes"; 
export default function App(){
  const {state} =useContext(AppContext);

  return(
    <div className={`min-h-screen ${
      state.theme ==="dark" ? "bg-gray-900 text-gray-100":"bg-gray-50 text-gray-900"
    }`}>
      {/* navbar */}
      <NavBar/>
      <main className="max-w-6xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Dashboard/>}/>
          {/* Tasks */}
          <Route path="/tasks" element={<Tasks/>}/>
          <Route path="/tasks/:id" element={<TaskDetails/>}/>
          {/* Notes */}
          <Route path="/notes" element={<Notes/>}/>
          <Route path="/notes/:id" element={<NoteEditor/>}/>
          </Routes>
      </main>
    </div>
  )
}
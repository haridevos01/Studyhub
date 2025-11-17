import React, { useContext } from 'react';
import { Link, NavLink } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const NavBar = () => {
  const { state, dispatch } = useContext(AppContext);

  return (
    <header className="bg-white dark:bg-gray-900 shadow-md py-3">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link 
          to="/" 
          className="text-xl font-bold text-gray-800 dark:text-white"
        >
          Study Hub
        </Link>

        {/* Navigation Links */}
        <nav className="flex gap-6 text-gray-700 dark:text-gray-300">
          <NavLink 
            to="/" 
            end
            className={({ isActive }) => 
              isActive 
                ? "font-semibold underline underline-offset-4 text-blue-600 dark:text-blue-400" 
                : "hover:text-blue-600 dark:hover:text-blue-400"
            }
          >
            Dashboard
          </NavLink>

          <NavLink 
            to="/tasks" 
            end
            className={({ isActive }) => 
              isActive 
                ? "font-semibold underline underline-offset-4 text-blue-600 dark:text-blue-400" 
                : "hover:text-blue-600 dark:hover:text-blue-400"
            }
          >
            Task
          </NavLink>

          <NavLink 
            to="/notes" 
            end
            className={({ isActive }) => 
              isActive 
                ? "font-semibold underline underline-offset-4 text-blue-600 dark:text-blue-400" 
                : "hover:text-blue-600 dark:hover:text-blue-400"
            }
          >
            Notes
          </NavLink>

          <NavLink 
            to="/courses" 
            end
            className={({ isActive }) => 
              isActive 
                ? "font-semibold underline underline-offset-4 text-blue-600 dark:text-blue-400" 
                : "hover:text-blue-600 dark:hover:text-blue-400"
            }
          >
            Courses
          </NavLink>
        </nav>

        {/* Theme Toggle Button */}
        <button
          onClick={() => dispatch({ type: "TOGGLE_THEME" })}
          className="px-4 py-1 border border-gray-500 dark:border-gray-300 rounded-lg 
                     hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          {state.theme === "dark" ? "Light" : "Dark"}
        </button>
      </div>
    </header>
  );
};

export default NavBar;

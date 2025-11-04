import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white py-3 px-6 flex justify-between">
      <h2 className="font-bold text-lg">Pros Todo App</h2>

      <div className="flex gap-4">
        <Link to="/">Todos</Link>
        <Link to="/chatgpt">ChatGPT</Link>
        <Link to="/login">Logout</Link>
      </div>
    </nav>
  );
}

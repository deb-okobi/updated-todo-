import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchTodos, Todo } from "../utils/api"; // ✅ Import Todo correctly
import Pagination from "../components/Pagination";
import ChatGPT from "./chatGPT";
import { Link } from "react-router-dom";
import TodoItem from "../components/TodoItem";
import Navbar from "../components/Navbar"; // ✅ Added Navbar

export default function TodoList() {
  // ✅ Type inference works automatically now (no <Todo[]> needed)
  const { data = [], isLoading, error } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  const [todos, setTodos] = useState<Todo[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 10;

  useEffect(() => {
    setTodos(data);
  }, [data]);

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;

  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentTodos = filteredTodos.slice(indexOfFirst, indexOfLast);

  const handleDelete = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleEdit = (id: number, newTitle: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, title: newTitle } : todo
      )
    );
  };

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error loading todos</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <Navbar />
      <div className="text-center mt-6">
  <ChatGPT />
</div>


      <h1 className="text-xl font-bold mb-4">Todo List</h1>

      <input
        type="text"
        placeholder="Search todos..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full border rounded p-2 mb-4 outline-none"
      />

      {currentTodos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={handleDelete}
          onEdit={handleEdit}
          onToggle={() => {}} // ✅ Optional if you haven’t added toggle yet
        />
      ))}

      <div className="text-center">
        <Link to="/chatgpt">
          <button
            style={{
              marginTop: "20px",
              padding: "10px 15px",
              background: "#4B7BEC",
              borderRadius: "8px",
              color: "#fff",
              fontSize: "16px",
            }}
          >
            Chat With AI 🤖
          </button>
        </Link>
      </div>

      <Pagination
        totalItems={filteredTodos.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

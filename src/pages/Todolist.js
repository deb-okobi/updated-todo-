import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "../utils/api";
import Pagination from "../components/Pagination";

import TodoItem from "../components/TodoItem";



export default function TodoList() {
  const { data = [], isLoading , error} = useQuery({queryKey: ['todos'], queryFn: fetchTodos});
  const [todos, setTodos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    setTodos(data);
  }, [data]);

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const filteredTodos = todos.filter(todo =>
    todo.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const currentTodos = filteredTodos.slice(indexOfFirst, indexOfLast);

  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleEdit = (id, newTitle) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, title: newTitle } : todo
      )
    );
  };

  if (isLoading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">Error loading todos</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Todo List</h1>
      <input
        type="text"
        placeholder="Search todos..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full border rounded p-2 mb-4 outline-none"
      />

      {currentTodos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />
      ))}
      {currentTodos.map(todo => <TodoItem key={todo.id} todo={todo} />)}
      <Pagination
        totalItems={data.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

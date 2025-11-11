// src/pages/TodoList.tsx
import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Pagination from "../components/Pagination";
import ChatGPT from "./chatGPT";
import { Link } from "react-router-dom";
import TodoItem from "../components/TodoItem";
import Navbar from "../components/Navbar";
import { fetchTodos } from "../api";

// ✅ Define the Todo type
export interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

export default function TodoList() {
  // ✅ Fetch data safely with proper type
  const {
    data = [], // default to empty array
    isLoading,
    error,
  } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: fetchTodos,
  });

  // ✅ State management
  const [todos, setTodos] = useState<Todo[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const itemsPerPage = 5;

  // ✅ Update state only when data changes
  useEffect(() => {
    setTodos(data ?? []);
  }, [data]);

  // ✅ Filtering + Pagination
  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentTodos = filteredTodos.slice(indexOfFirst, indexOfLast);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  // ✅ Loading and error states
  if (isLoading) return <p className="text-center mt-8">Loading todos...</p>;
  if (error) return <p className="text-center mt-8 text-red-500">Error loading todos.</p>;

  return (
    <div>
      <Navbar />
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4 text-center">Todo List</h1>

        <input
          type="text"
          placeholder="Search todos..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full border border-gray-300 p-2 rounded-md mb-4"
        />

        <div className="space-y-2">
          {currentTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </div>

        <Pagination
          itemsPerPage={itemsPerPage}
          totalItems={filteredTodos.length}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />

        <div className="mt-6">
          <ChatGPT />
        </div>

        <div className="mt-4 text-center">
          <Link
            to="/create"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add New Todo
          </Link>
        </div>
      </div>
    </div>
  );
}

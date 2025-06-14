import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "../utils/api";
import Pagination from "../components/pagination"
import TodoItem from "../component/Todoitem";
import { useState } from "react";

export default function TodoList() {
  const { data = [], isLoading } = useQuery(["todos"], fetchTodos);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentTodos = data.slice(indexOfFirst, indexOfLast);

  if (isLoading) return <p className="text-center">Loading...</p>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-xl font-bold mb-4">Todo List</h1>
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

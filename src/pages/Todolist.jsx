import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "../utils/Api";
import Pagination from "../components/pagination"
import TodoItem from "../components/Todoitem";
import { useState } from "react";

export default function TodoList() {
  const { data = [], isLoading } = useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
  });
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentTodos = data.slice(indexOfFirst, indexOfLast);

  if (isLoading) return <p className="text-center">Loading...</p>;

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Todo List</h1>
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

import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const fetchTodo = async (id) => {
  const { data } = await axios.get(`https://jsonplaceholder.typicode.com/todos/${id}`);
  return data;
};

export default function TodoDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useQuery(["todo", id], () => fetchTodo(id));

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-xl font-bold mb-2">{data.title}</h1>
      <p>Status: {data.completed ? "✅ Completed" : "❌ Incomplete"}</p>
      <button onClick={() => navigate(-1)} className="mt-4 bg-blue-500 text-white px-3 py-1 rounded">Back</button>
    </div>
  );
}

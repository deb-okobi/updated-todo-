import axios from "axios";
import { User } from "lucide-react";


export const fetchTodos = async (): Promise<Todo[]> => {
  try {
    const { data } = await axios.get<Todo[]>(
      "https://jsonplaceholder.typicode.com/todos"
    );
    return data;
  } catch (error) {
    console.error("Error fetching todos:", error);
    throw error;
  }
};

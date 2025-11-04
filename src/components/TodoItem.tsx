import { useState } from "react";
import { Trash2, Edit2, Check, X, ChevronRight } from "lucide-react";
import { Todo } from "../utils/api";

interface TodoItemProps {
  todo: Todo;
  onDelete: (id: number) => void;
  onEdit: (id: number, newTitle: string) => void;
  onToggle: (id: number) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onDelete, onEdit, onToggle }) => {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editText, setEditText] = useState<string>(todo.title);

  const handleSave = (): void => {
    if (editText.trim() && editText !== todo.title) {
      onEdit(todo.id, editText.trim());
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") {
      setEditText(todo.title);
      setIsEditing(false);
    }
  };

  return (
    <div className="flex items-center justify-between p-2 mb-1 bg-black border border-gray-200 rounded-lg shadow-sm">
      <div className="flex items-center">
        <div
          className={`w-1 h-12 ${
            todo.completed ? "bg-green-500" : "bg-blue-500"
          } rounded-full mr-3`}
        ></div>
        <div className="flex items-center">
          <ChevronRight className="w-4 h-4 text-gray-400 mr-2" />
          <div>
            <h5 className="text-xs text-gray-400">
              Status: {todo.completed ? "Completed" : "Pending"}
            </h5>
            {isEditing ? (
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleKeyPress}
                className="h-8 border rounded px-1"
                autoFocus
              />
            ) : (
              <span
                onClick={() => onToggle(todo.id)}
                className={`block cursor-pointer ${
                  todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {todo.title}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 opacity-1">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="h-8 w-8 p-0 bg-green-500 text-white rounded"
            >
              <Check className="h-4 w-4 mx-auto" />
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="h-8 w-8 p-0 bg-gray-300 rounded"
            >
              <X className="h-4 w-4 mx-auto" />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="h-8 w-8 p-0 bg-blue-500 text-white rounded"
            >
              <Edit2 className="h-4 w-4 mx-auto" />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="h-8 w-8 p-0 bg-red-500 text-white rounded"
            >
              <Trash2 className="h-4 w-4 mx-auto" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;

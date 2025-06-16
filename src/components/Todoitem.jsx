import { useState } from "react"
import { Trash2, Edit2, Check, X, ChevronRight } from "lucide-react"

function TodoItem( { todo } ) {
    const [isEditing, setIsEditing] = useState(false)
    const [editText, setEditText] = useState("")

    const handleToggle = () => {
      return;
    }
  
    const handleDelete = () => {
      return;
    }
  
    // const handleEdit = () => {
    //   if (isEditing) {
    //     if (editText.trim() && editText !== todo.text) {
    //       onEdit?.(todo.id, editText.trim())
    //     }
    //     setIsEditing(false)
    //   } else {
    //     setEditText(todo.text)
    //     setIsEditing(true)
    //   }
    // }
  
    const handleCancel = () => {
      setEditText(todo.text)
      setIsEditing(false)
    }
  
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        // handleEdit()
      } else if (e.key === "Escape") {
        handleCancel()
      }
    }
  
    return (
    <div className="flex items-center justify-between p-2 mb-1 bg-white border border-gray-200 rounded-lg shadow-sm">
      <div className="flex items-center">
        <div className="w-1 h-12 bg-blue-500 rounded-full mr-3"></div>
        <div className="flex items-center">
          <ChevronRight className="w-4 h-4 text-gray-400 mr-2" />
          <div>
            {isEditing ? (
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleKeyPress}
                className="h-8"
                autoFocus
              />
            ) : (
              <>
              <h5 className="text-xs text-gray-400">status: {todo.completed? "Completed": "Pending"}</h5>
              <span
                className={`block truncate ${todo.completed ? "mt-0 text-sm text-wrap line-through text-muted-foreground" : "mt-0 text-sm text-wrap text-foreground"}`}
              >
                {todo.title}
              </span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1 opacity-1">
        {isEditing ? (
          <>
            <button size="sm" variant="ghost"  className="h-8 w-8 p-0">
              <Check className="h-4 w-4" />
            </button>
            <button size="sm" variant="ghost" onClick={handleCancel} className="h-8 w-8 p-0">
              <X className="h-4 w-4" />
            </button>
          </>
        ) : (
          <>
            <button size="sm" variant="ghost"  className="h-8 w-8 p-0">
              <Edit2 className="h-4 w-4" />
            </button>
            <button
              size="sm"
              variant="ghost"
              onClick={handleDelete}
              className="h-8 w-8 p-0 text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TodoItem;
import { Trash2, Check } from 'lucide-react';

function TodoItem({ todo, onToggleComplete, onDeleteTodo }) {
  return (
    <li className="todo-item">
      <button
        onClick={() => onToggleComplete(todo.id)}
        className={`checkbox ${todo.completed ? 'checked' : ''}`}
      >
        {todo.completed && <Check size={16} />}
      </button>
      
      <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
        {todo.text}
      </span>
      
      <button
        onClick={() => onDeleteTodo(todo.id)}
        className="delete-button"
      >
        <Trash2 size={18} />
      </button>
    </li>
  );
}

export default TodoItem;
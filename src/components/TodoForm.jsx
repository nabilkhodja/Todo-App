import { useState } from 'react';
import { Plus } from 'lucide-react';

function TodoForm({ onAddTodo }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== '') {
      onAddTodo(inputValue);
      setInputValue('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Ajouter une nouvelle tâche..."
        className="todo-input"
      />
      <button type="submit" className="add-button">
        <Plus size={20} />
        Ajouter
      </button>
    </form>
  );
}

export default TodoForm;
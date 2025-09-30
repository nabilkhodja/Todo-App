import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoStats from './components/TodoStats';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);

  // Ajouter une tâche
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  // Supprimer une tâche
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // Basculer l'état terminé/non terminé
  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div className="app-container">
      <div className="app-wrapper">
        <header className="app-header">
          <h1>📝 Ma Todo List</h1>
          <p>Organisez vos tâches quotidiennes</p>
        </header>

        <TodoForm onAddTodo={addTodo} />
        
        <TodoStats todos={todos} />
        
        <TodoList 
          todos={todos}
          onToggleComplete={toggleComplete}
          onDeleteTodo={deleteTodo}
        />
      </div>
    </div>
  );
}

export default App;
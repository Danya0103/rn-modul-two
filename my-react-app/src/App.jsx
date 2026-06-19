import React, { useState } from 'react';
import Header from './Header';
import TodoList from './TodoList';

function App() {
  const [isLightMode, setIsLightMode] = useState(true);

  const startTasks = [
    { id: 1, text: 'Вивчити базовий React', completed: false },
    { id: 2, text: 'Здати лабораторну роботу', completed: false },
    { id: 3, text: 'Випити кави', completed: true },
  ];

  const themeStyles = {
    backgroundColor: isLightMode ? '#ffffff' : '#2c3e50',
    color: isLightMode ? '#000000' : '#ffffff',
    padding: '20px',
    minHeight: '100vh',
    transition: 'all 0.3s ease'
  };

  return (
      <div style={themeStyles}>
        {}
        <button onClick={() => setIsLightMode(!isLightMode)} style={{ padding: '10px', marginBottom: '20px' }}>
          Змінити тему на {isLightMode ? 'Темну 🌙' : 'Світлу ☀️'}
        </button>

        <hr />

        {}
        {}
        <Header
            text={isLightMode ? "Привіт у Світлій темі!" : "Ласкаво просимо в Темряву!"}
            color={isLightMode ? "deepskyblue" : "tomato"}
        />

        <hr />

        {}
        <TodoList initialTasks={startTasks} />
      </div>
  );
}

export default App;
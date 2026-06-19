import React, { useState } from 'react';

function TodoList({ initialTasks }) {
    const [tasks, setTasks] = useState(initialTasks);

    const toggleTask = (id) => {
        const updatedTasks = tasks.map(task => {
            if (task.id === id) {
                return { ...task, completed: !task.completed };
            }
            return task;
        });
        setTasks(updatedTasks);
    };

    return (
        <div>
            <h3>Мій список завдань:</h3>
            <ul>
                {tasks.map(task => (
                    <li
                        key={task.id}
                        onClick={() => toggleTask(task.id)}
                        style={{
                            textDecoration: task.completed ? 'line-through' : 'none',
                            color: task.completed ? 'gray' : 'black',
                            cursor: 'pointer',
                            marginBottom: '5px'
                        }}
                    >
                        {task.text} {task.completed ? '✅' : '❌'}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TodoList;
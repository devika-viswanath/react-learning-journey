import React from 'react'

const Task = () => {
  const tasklist = [
    { id: 1, name: 'a' },
    { id: 2, name: 'b' },
    { id: 3, name: 'c' }
  ];

  return (
    <div>
     
      <ul>

        {/* Implicit return  */}
        {tasklist.map(task => (
          <li
            key={task.id}
            style={{ color: task.id % 2 === 0 ? "green" : "red" }}
          >
            {task.name}
          </li>
        ))}

        {/* Explicit return */}
        {tasklist.map(task => {
          return (
            <li
              key={task.id}
              style={{ color: task.id % 2 === 0 ? "green" : "red" }}
            >
              {task.name}
            </li>
          );
        })}

      </ul>
    </div>
  );
};

export default Task;

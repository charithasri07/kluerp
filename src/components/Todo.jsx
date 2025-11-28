import React, { useState } from 'react';

const Todo = () => {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  // Add task
  const addTask = () => {
    if (task !== '') {
      setTasks([...tasks, { text: task, status: "pending" }]);
      setTask('');
    }
  };

  // Mark as complete (remove task)
  const completeTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  // Mark as not completed (highlight red)
  const notCompleteTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].status = "notCompleted";
    setTasks(newTasks);
  };

  return (
    <div>
      <h1 style={{ backgroundColor: "orange" }}>TO DO LIST</h1>
      <form>
        <input 
          type="text" 
          value={task} 
          onChange={e => setTask(e.target.value)} 
        /> &nbsp;
        <input 
          type="button" 
          onClick={addTask} 
          value="ADD" 
        />
        <ol>
          {tasks.map((element, index) => (
            <li 
              key={index} 
              style={{ 
                color: element.status === "notCompleted" ? "red" : "black",
                marginBottom: "10px"   // ✅ space between tasks
              }}
            >
              {element.text} &nbsp;
              <button type="button" onClick={() => completeTask(index)}>Complete</button>
              &nbsp;
              <button type="button" onClick={() => notCompleteTask(index)}>Not Completed</button>
            </li>
          ))}
        </ol>
      </form>
    </div>
  );
};

export default Todo;

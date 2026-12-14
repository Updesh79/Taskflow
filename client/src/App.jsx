
import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:5000/api/tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const getTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    await axios.post(API, { title });
    setTitle('');
    getTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    getTasks();
  };

  const toggleTask = async (task) => {
    await axios.put(`${API}/${task._id}`, {
      completed: !task.completed
    });
    getTasks();
  };

  useEffect(() => {
    getTasks();
  }, []);

  return (
    <div className="container">
      <h1>TaskFlow</h1>
      <p>Manage your daily tasks easily.</p>

      <form onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter a new task..."
        />
        <button type="submit">Add Task</button>
      </form>

      <div className="tasks">
        {tasks.map((task) => (
          <div className="task" key={task._id}>
            <span
              onClick={() => toggleTask(task)}
              className={task.completed ? 'completed' : ''}
            >
              {task.title}
            </span>

            <button onClick={() => deleteTask(task._id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;

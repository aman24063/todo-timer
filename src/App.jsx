import { useState, useEffect } from 'react';
import Timer from './components/Timer';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('focusflow-tasks');
    if (savedTasks) {
      try {
        return JSON.parse(savedTasks);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [activeTaskId, setActiveTaskId] = useState(null);

  useEffect(() => {
    localStorage.setItem('focusflow-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const activeTask = tasks.find(t => t.id === activeTaskId);

  return (
    <div className="app-container">
      <Timer activeTask={activeTask} />
      <TaskList 
        tasks={tasks} 
        setTasks={setTasks} 
        activeTaskId={activeTaskId} 
        setActiveTaskId={setActiveTaskId} 
      />
    </div>
  );
}

export default App;

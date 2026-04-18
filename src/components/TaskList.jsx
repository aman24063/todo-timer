import { useState } from 'react';
import { Plus, Trash2, CheckSquare } from 'lucide-react';

export default function TaskList({ tasks, setTasks, activeTaskId, setActiveTaskId }) {
  const [newTaskText, setNewTaskText] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    
    const newTask = {
      id: Date.now().toString(),
      text: newTaskText.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    setTasks(prev => [newTask, ...prev]);
    setNewTaskText('');
  };

  const toggleTask = (taskId, e) => {
    e.stopPropagation();
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, completed: !task.completed } : task
    ));
    if (activeTaskId === taskId) {
      setActiveTaskId(null);
    }
  };

  const deleteTask = (taskId, e) => {
    e.stopPropagation();
    setTasks(prev => prev.filter(task => task.id !== taskId));
    if (activeTaskId === taskId) {
      setActiveTaskId(null);
    }
  };

  const setTaskActive = (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (task && !task.completed) {
      setActiveTaskId(activeTaskId === taskId ? null : taskId);
    }
  };

  return (
    <div className="glass-panel tasks-section">
      <div className="tasks-header">
        <h2>Tasks</h2>
      </div>

      <form onSubmit={addTask} className="task-input-container">
        <input 
          type="text" 
          className="task-input" 
          placeholder="What are you working on?" 
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
        />
        <button type="submit" className="btn-add">
          <Plus size={20} />
        </button>
      </form>

      <div className="tasks-list">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <CheckSquare size={48} />
            <p>No tasks yet. Add one above to get started!</p>
          </div>
        ) : (
          tasks.map(task => (
            <div 
              key={task.id} 
              className={`task-item ${task.completed ? 'completed' : ''}`}
              style={{
                borderColor: activeTaskId === task.id ? 'var(--primary)' : '',
                boxShadow: activeTaskId === task.id ? '0 0 0 1px var(--primary)' : 'none',
                cursor: task.completed ? 'default' : 'pointer'
              }}
              onClick={() => setTaskActive(task.id)}
            >
              <div 
                className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                onClick={(e) => toggleTask(task.id, e)}
              >
                {task.completed && <CheckSquare size={14} strokeWidth={3} />}
              </div>
              
              <div className="task-content">
                <p className="task-text">{task.text}</p>
                {activeTaskId === task.id && (
                  <span className="task-meta" style={{ color: 'var(--primary)' }}>
                    Currently focusing
                  </span>
                )}
              </div>

              <button 
                className="btn-icon" 
                onClick={(e) => deleteTask(task.id, e)}
                title="Delete task"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

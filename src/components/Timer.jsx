import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

const MODES = {
  pomodoro: { name: 'Pomodoro', duration: 25 * 60 },
  shortBreak: { name: 'Short Break', duration: 5 * 60 },
  longBreak: { name: 'Long Break', duration: 15 * 60 }
};

export default function Timer({ activeTask }) {
  const [mode, setMode] = useState('pomodoro');
  const [timeLeft, setTimeLeft] = useState(MODES.pomodoro.duration);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      // Play a notification sound here if needed
      if (window.Notification && Notification.permission === "granted") {
        new Notification("FocusFlow", { body: `${MODES[mode].name} session finished!` });
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode]);

  useEffect(() => {
    // Request notification permission
    if (window.Notification && Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(MODES[mode].duration);
  };

  const changeMode = (newMode) => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(MODES[newMode].duration);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="glass-panel timer-section">
      <div className="mode-selector">
        {Object.entries(MODES).map(([key, val]) => (
          <button
            key={key}
            className={`mode-btn ${mode === key ? 'active' : ''}`}
            onClick={() => changeMode(key)}
          >
            {val.name}
          </button>
        ))}
      </div>

      <div className="time-display">
        {formatTime(timeLeft)}
      </div>

      <div style={{ color: 'var(--text-muted)', marginBottom: '2rem', height: '1.5rem' }}>
        {activeTask ? `Focusing on: ${activeTask.text}` : 'Select a task to focus on'}
      </div>

      <div className="controls">
        <button className="btn-secondary" onClick={resetTimer}>
          <RotateCcw size={24} />
        </button>
        <button className="btn-main" onClick={toggleTimer}>
          {isActive ? <Pause size={32} /> : <Play size={32} style={{ marginLeft: '4px' }} />}
        </button>
      </div>
    </div>
  );
}

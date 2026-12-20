import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, Circle, Clock3, Plus, Sparkles, Trash2, X, Leaf, Play, Pause, RotateCcw, Flame } from 'lucide-react';

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export default function ProductivityPanel({ visible, onClose, tasks, setTasks, habits, setHabits, onTaskReward, onFocusReward, focusSessions, collected }) {
  const [tab, setTab] = useState('tasks');
  const [newTask, setNewTask] = useState('');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [duration, setDuration] = useState(25);
  const [running, setRunning] = useState(false);
  const [focusDone, setFocusDone] = useState(false);
  const completionAwarded = useRef(false);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => {
      setSecondsLeft(previous => Math.max(0, previous - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (running && secondsLeft === 0 && !completionAwarded.current) {
      completionAwarded.current = true;
      setRunning(false);
      setFocusDone(true);
      onFocusReward();
    }
  }, [running, secondsLeft, onFocusReward]);

  const completedTasks = tasks.filter(task => task.done).length;
  const taskProgress = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0;
  const completedHabits = habits.filter(habit => habit.done).length;
  const habitProgress = habits.length ? Math.round((completedHabits / habits.length) * 100) : 0;
  const milestones = [
    { title: 'First step', detail: 'Complete a task', unlocked: tasks.some(task => task.done), icon: Check },
    { title: 'Quiet mind', detail: 'Finish a focus session', unlocked: focusSessions > 0, icon: Clock3 },
    { title: 'Memory keeper', detail: 'Find three shards', unlocked: collected.length >= 3, icon: Sparkles },
    { title: 'Gentle rhythm', detail: 'Complete every habit', unlocked: habits.length > 0 && habits.every(habit => habit.done), icon: Leaf }
  ];
  const circumference = 2 * Math.PI * 58;
  const timerProgress = 1 - secondsLeft / (duration * 60);

  const addTask = (event) => {
    event.preventDefault();
    const clean = newTask.trim();
    if (!clean) return;
    setTasks(previous => [...previous, { id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, text: clean, done: false }]);
    setNewTask('');
  };

  const toggleTask = (id) => {
    const selected = tasks.find(task => task.id === id);
    if (selected && !selected.done) onTaskReward();
    setTasks(previous => previous.map(task => task.id === id ? { ...task, done: !task.done } : task));
  };

  const resetTimer = (nextDuration = duration) => {
    completionAwarded.current = false;
    setRunning(false);
    setFocusDone(false);
    setDuration(nextDuration);
    setSecondsLeft(nextDuration * 60);
  };

  if (!visible) return null;

  return (
    <div className="modal-scrim" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="productivity-panel glass-panel" role="dialog" aria-modal="true" aria-label="Havenwood notebook">
        <div className="panel-topline">
          <div className="panel-heading">
            <div className="panel-icon"><BookOpen size={18} /></div>
            <div><span className="eyebrow">YOUR QUIET CORNER</span><h2>The notebook</h2></div>
          </div>
          <button className="icon-button close-button" onClick={onClose} aria-label="Close notebook"><X size={19} /></button>
        </div>

        <div className="notebook-tabs" role="tablist">
          <button className={tab === 'tasks' ? 'active' : ''} onClick={() => setTab('tasks')}><Check size={15} /> Tasks</button>
          <button className={tab === 'focus' ? 'active' : ''} onClick={() => setTab('focus')}><Clock3 size={15} /> Focus</button>
          <button className={tab === 'habits' ? 'active' : ''} onClick={() => setTab('habits')}><Leaf size={15} /> Habits</button>
        </div>

        {tab === 'tasks' && <div className="panel-content">
          <div className="section-intro">
            <div><span className="eyebrow">A LITTLE AT A TIME</span><h3>Today's intentions</h3><p>Small steps still move you forward.</p></div>
            <div className="progress-ring small-ring" style={{ '--progress': `${taskProgress}%` }}><strong>{taskProgress}%</strong></div>
          </div>
          <form className="add-task-form" onSubmit={addTask}>
            <input value={newTask} onChange={event => setNewTask(event.target.value)} placeholder="What would you like to do?" aria-label="New task" maxLength={90} />
            <button type="submit" aria-label="Add task"><Plus size={18} /></button>
          </form>
          <div className="task-list">
            {tasks.length === 0 && <div className="empty-state"><Sparkles size={22} /><strong>A fresh page.</strong><span>Add one small intention to begin.</span></div>}
            {tasks.map(task => <div className={`task-row ${task.done ? 'is-done' : ''}`} key={task.id}>
              <button className="task-check" onClick={() => toggleTask(task.id)} aria-label={task.done ? 'Mark task incomplete' : 'Complete task'}>{task.done ? <Check size={15} /> : <Circle size={17} />}</button>
              <span>{task.text}</span>
              <button className="task-delete" onClick={() => setTasks(previous => previous.filter(item => item.id !== task.id))} aria-label="Delete task"><Trash2 size={15} /></button>
            </div>)}
          </div>
          <div className="soft-note"><Sparkles size={15} /><span>Completing a task earns <b>10 glow points</b>.</span></div>
          <div className="milestones-block"><div className="milestones-heading"><span className="eyebrow">LITTLE MILESTONES</span><span>{milestones.filter(item => item.unlocked).length}/4 found</span></div><div className="milestones-grid">{milestones.map(item => { const Icon = item.icon; return <div key={item.title} className={`milestone-card ${item.unlocked ? 'unlocked' : ''}`}><Icon size={15} /><div><strong>{item.title}</strong><span>{item.detail}</span></div></div>; })}</div></div>
        </div>}

        {tab === 'focus' && <div className="panel-content focus-content">
          <span className="eyebrow">MAKE SPACE FOR ONE THING</span>
          <h3>A little focused time</h3>
          <p>Settle in. The forest can wait.</p>
          <div className="timer-wrap">
            <svg viewBox="0 0 140 140" className="timer-svg" aria-hidden="true">
              <circle cx="70" cy="70" r="58" className="timer-track" />
              <circle cx="70" cy="70" r="58" className="timer-value" style={{ strokeDasharray: circumference, strokeDashoffset: circumference * (1 - timerProgress) }} />
            </svg>
            <div className="timer-readout"><strong>{formatTime(secondsLeft)}</strong><span>{running ? 'IN YOUR FLOW' : focusDone ? 'WELL DONE' : 'READY WHEN YOU ARE'}</span></div>
          </div>
          <div className="duration-choices">
            {[15, 25, 45].map(value => <button key={value} className={duration === value ? 'selected' : ''} onClick={() => resetTimer(value)} disabled={running}>{value} min</button>)}
          </div>
          <div className="timer-actions">
            <button className="primary-action" onClick={() => { if (focusDone) resetTimer(duration); else setRunning(!running); }}>{running ? <><Pause size={16} /> Pause</> : <><Play size={16} /> {focusDone ? 'Start again' : 'Begin focus'}</>}</button>
            <button className="secondary-action" onClick={() => resetTimer()} aria-label="Reset timer"><RotateCcw size={16} /></button>
          </div>
          <div className="focus-stats"><div><strong>{focusSessions}</strong><span>sessions completed</span></div><div><strong>+25</strong><span>glow points per session</span></div></div>
          {focusDone && <div className="success-note"><Sparkles size={16} /> Your focus session is complete. Take a gentle break.</div>}
        </div>}

        {tab === 'habits' && <div className="panel-content">
          <div className="section-intro">
            <div><span className="eyebrow">GENTLE REPETITION</span><h3>Daily rituals</h3><p>Care for the person doing the work.</p></div>
            <div className="progress-ring small-ring" style={{ '--progress': `${habitProgress}%` }}><strong>{habitProgress}%</strong></div>
          </div>
          <div className="habit-list">
            {habits.map(habit => <button key={habit.id} className={`habit-row ${habit.done ? 'is-done' : ''}`} onClick={() => setHabits(previous => previous.map(item => item.id === habit.id ? { ...item, done: !item.done } : item))}>
              <span className="habit-check">{habit.done ? <Check size={15} /> : <Circle size={17} />}</span>
              <span>{habit.name}</span>
              {habit.done && <span className="habit-done-label">DONE</span>}
            </button>)}
          </div>
          <div className="soft-note"><Flame size={15} /><span>Consistency is a kindness, not a competition.</span></div>
        </div>}

        <div className="panel-footer"><span>HAVENWOOD JOURNAL</span><span>Saved on this device</span></div>
      </section>
    </div>
  );
}

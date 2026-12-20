import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Loader } from '@react-three/drei';
import { ArrowRight, Sparkles, CloudSun, Leaf, BookOpen, Keyboard } from 'lucide-react';
import World from './game/World.jsx';
import { soundscape } from './game/audioEngine.js';
import { usePersistedState } from './hooks/usePersistedState.js';
import ProductivityPanel from './components/ProductivityPanel.jsx';
import SettingsPanel from './components/SettingsPanel.jsx';
import { GameHud } from './components/Hud.jsx';
import { STARTER_HABITS } from './data.js';

const DEFAULT_SETTINGS = {
  quality: 'medium',
  timeOfDay: 17.2,
  autoCycle: true,
  weather: 'clear',
  effects: true,
  sensitivity: 1
};

export default function App() {
  const [settings, setSettings] = usePersistedState('havenwood.settings.v1', DEFAULT_SETTINGS);
  const [tasks, setTasks] = usePersistedState('havenwood.tasks.v1', []);
  const [habits, setHabits] = usePersistedState('havenwood.habits.v1', STARTER_HABITS);
  const localToday = new Date();
  const todayKey = `${localToday.getFullYear()}-${String(localToday.getMonth() + 1).padStart(2, '0')}-${String(localToday.getDate()).padStart(2, '0')}`;
  const [habitDate, setHabitDate] = usePersistedState('havenwood.habits.date.v1', todayKey);
  const [xp, setXp] = usePersistedState('havenwood.xp.v1', 0);
  const [collected, setCollected] = usePersistedState('havenwood.collectibles.v1', []);
  const [focusSessions, setFocusSessions] = usePersistedState('havenwood.focusSessions.v1', 0);
  const [trackId, setTrackId] = usePersistedState('havenwood.track.v1', 'lofi');
  const [volume, setVolume] = usePersistedState('havenwood.volume.v1', 0.42);
  const [playing, setPlaying] = useState(false);
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [nearby, setNearby] = useState(null);
  const [toast, setToast] = useState('');
  const [entered, setEntered] = useState(false);
  const [clockTime, setClockTime] = useState(settings.timeOfDay);
  const playerPositionRef = useRef({ x: 0, y: 0, z: 7 });
  const controlsRef = useRef({ keys: {}, joystick: { x: 0, y: 0 }, locked: true });
  const toastTimer = useRef(null);

  useEffect(() => {
    soundscape.setVolume(volume);
  }, [volume]);

  useEffect(() => {
    controlsRef.current.locked = !entered || notebookOpen || settingsOpen;
  }, [entered, notebookOpen, settingsOpen]);

  useEffect(() => {
    if (habitDate !== todayKey) {
      setHabits(previous => previous.map(habit => ({ ...habit, done: false })));
      setHabitDate(todayKey);
    }
  }, [habitDate, todayKey, setHabits, setHabitDate]);

  useEffect(() => {
    if (!settings.autoCycle) {
      setClockTime(settings.timeOfDay);
      return undefined;
    }
    const timer = window.setInterval(() => setClockTime(previous => (previous + 0.025) % 24), 12000);
    return () => window.clearInterval(timer);
  }, [settings.autoCycle, settings.timeOfDay]);

  useEffect(() => () => {
    soundscape.stop();
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2600);
  }, []);

  const addXp = useCallback((amount) => setXp(previous => previous + amount), [setXp]);

  const handleTaskReward = useCallback(() => {
    addXp(10);
    showToast('+10 glow points · A little progress');
  }, [addXp, showToast]);

  const handleFocusReward = useCallback(() => {
    addXp(25);
    setFocusSessions(previous => previous + 1);
    showToast('+25 glow points · Focus session complete');
  }, [addXp, setFocusSessions, showToast]);

  const handleCollect = useCallback((id) => {
    if (collected.includes(id)) return;
    setCollected(previous => previous.includes(id) ? previous : [...previous, id]);
    const names = { 'memory-1': 'Fernlight', 'memory-2': 'Bluebell', 'memory-3': 'Dawnstone', 'memory-4': 'Moonseed', 'memory-5': 'Mosslight' };
    addXp(25);
    showToast(`You found ${names[id] || 'a memory shard'} · +25 glow points`);
    setNearby(null);
  }, [addXp, collected, setCollected, showToast]);

  const handleInteract = useCallback(() => {
    if (!nearby) {
      setNotebookOpen(true);
      return;
    }
    if (nearby.id === 'notebook') setNotebookOpen(true);
    else if (nearby.id === 'bench' || nearby.id === 'stand') {
      controlsRef.current.keys.e = true;
      window.setTimeout(() => { controlsRef.current.keys.e = false; }, 120);
    } else handleCollect(nearby.id);
  }, [nearby, handleCollect]);

  const toggleMusic = useCallback(async () => {
    try {
      if (playing) {
        await soundscape.pause();
        setPlaying(false);
      } else {
        if (soundscape.trackId === trackId && soundscape.context) await soundscape.resume();
        else await soundscape.play(trackId);
        setPlaying(true);
      }
    } catch (error) {
      showToast(error.message || 'Audio could not start in this browser.');
    }
  }, [playing, trackId, showToast]);

  const changeTrack = useCallback((nextTrack) => {
    setTrackId(nextTrack);
    if (playing) soundscape.play(nextTrack).catch(() => setPlaying(false));
  }, [playing, setTrackId]);

  const musicProps = useMemo(() => ({
    trackId,
    setTrackId: changeTrack,
    playing,
    onToggle: toggleMusic,
    volume,
    setVolume
  }), [trackId, changeTrack, playing, toggleMusic, volume, setVolume]);

  const completedTasks = tasks.filter(task => task.done).length;
  const level = Math.floor(xp / 100) + 1;
  const progress = xp % 100;
  const timeOfDay = settings.autoCycle ? clockTime : settings.timeOfDay;

  return (
    <main className="app-shell">
      <div className="world-frame">
        <Canvas
          shadows={settings.quality !== 'low'}
          dpr={settings.quality === 'low' ? 1 : settings.quality === 'high' ? [1, 1.7] : [1, 1.35]}
          camera={{ position: [0, 4.2, 14], fov: 54, near: 0.1, far: 160 }}
          gl={{ antialias: settings.quality !== 'low', alpha: false, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.setClearColor('#6f8d83');
            gl.toneMappingExposure = 1.04;
          }}
        >
          <Suspense fallback={null}>
            <World
              playerPositionRef={playerPositionRef}
              controlsRef={controlsRef}
              onNearbyChange={setNearby}
              onInteract={() => setNotebookOpen(true)}
              onCollect={handleCollect}
              collected={collected}
              timeOfDay={timeOfDay}
              weather={settings.weather}
              effects={settings.effects}
              quality={settings.quality}
              sensitivity={settings.sensitivity}
            />
          </Suspense>
        </Canvas>
        <Loader containerStyles={{ background: 'rgba(15, 28, 24, .72)', backdropFilter: 'blur(8px)' }} innerStyles={{ background: '#d8c5a1', width: '160px', height: '2px' }} barStyles={{ background: '#b8d4b3', height: '2px' }} dataStyles={{ color: '#e8eee6', fontFamily: 'DM Sans, sans-serif', fontSize: '11px' }} />
      </div>

      <GameHud
        xp={xp}
        level={level}
        progress={progress}
        nearby={nearby}
        onInteract={handleInteract}
        onNotebook={() => setNotebookOpen(true)}
        onSettings={() => setSettingsOpen(true)}
        timeOfDay={timeOfDay}
        weather={settings.weather}
        controlsRef={controlsRef}
        musicProps={musicProps}
      />

      {toast && <div className="toast-message"><Sparkles size={15} /><span>{toast}</span></div>}

      {!entered && <div className="welcome-overlay">
        <div className="welcome-card">
          <div className="welcome-orbit"><div className="welcome-leaf"><Leaf size={27} /></div><span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /><span className="orbit-dot dot-three" /></div>
          <span className="eyebrow">A SMALL WORLD, JUST FOR YOU</span>
          <h1>Welcome to<br /><em>Havenwood.</em></h1>
          <p>A quiet valley to wander, breathe, and make room for the things that matter.</p>
          <div className="welcome-features"><span><CloudSun size={15} /> Changing skies</span><span><BookOpen size={15} /> Your own notebook</span><span><Sparkles size={15} /> Little discoveries</span></div>
          <button className="enter-button" onClick={() => setEntered(true)}>Enter the valley <ArrowRight size={17} /></button>
          <div className="welcome-foot"><Keyboard size={13} /> WASD to move <i /> Mouse drag to look <i /> E to interact</div>
        </div>
      </div>}

      <ProductivityPanel
        visible={notebookOpen}
        onClose={() => setNotebookOpen(false)}
        tasks={tasks}
        setTasks={setTasks}
        habits={habits}
        setHabits={setHabits}
        onTaskReward={handleTaskReward}
        onFocusReward={handleFocusReward}
        focusSessions={focusSessions}
        collected={collected}
      />
      <SettingsPanel visible={settingsOpen} onClose={() => setSettingsOpen(false)} settings={settings} setSettings={setSettings} />

      <div className="sr-only" aria-live="polite">{completedTasks} of {tasks.length} tasks complete. {collected.length} memory shards found.</div>
    </main>
  );
}

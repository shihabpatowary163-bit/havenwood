import React, { useRef } from 'react';
import { BookOpen, Settings2, Play, Pause, SkipBack, SkipForward, Volume2, Headphones, Sparkles, Sun, CloudRain, Snowflake, CloudFog, Wind, Compass, Footprints } from 'lucide-react';
import { MUSIC_TRACKS } from '../data.js';

const weatherIcon = { clear: Sun, rain: CloudRain, snow: Snowflake, fog: CloudFog };

export function MusicPlayer({ trackId, setTrackId, playing, onToggle, volume, setVolume }) {
  const currentIndex = Math.max(0, MUSIC_TRACKS.findIndex(track => track.id === trackId));
  const current = MUSIC_TRACKS[currentIndex];
  const changeTrack = (direction) => {
    const next = (currentIndex + direction + MUSIC_TRACKS.length) % MUSIC_TRACKS.length;
    setTrackId(MUSIC_TRACKS[next].id);
  };
  return <div className="music-card hud-interactive">
    <div className="music-card-top">
      <div className="music-art"><Headphones size={18} /><span className="music-pulse" /></div>
      <div className="music-meta"><span className="eyebrow">NOW PLAYING</span><strong>{current.title}</strong><span>{current.kind}</span></div>
      <button className="mini-icon-button" onClick={onToggle} aria-label={playing ? 'Pause soundscape' : 'Play soundscape'}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
    </div>
    <div className="music-controls">
      <button className="mini-icon-button" onClick={() => changeTrack(-1)} aria-label="Previous soundscape"><SkipBack size={15} /></button>
      <button className="play-button" onClick={onToggle} aria-label={playing ? 'Pause' : 'Play'}>{playing ? <Pause size={15} /> : <Play size={15} />}</button>
      <button className="mini-icon-button" onClick={() => changeTrack(1)} aria-label="Next soundscape"><SkipForward size={15} /></button>
      <div className="volume-control"><Volume2 size={14} /><input aria-label="Volume" type="range" min="0" max="1" step="0.01" value={volume} onChange={event => setVolume(Number(event.target.value))} /></div>
    </div>
    <div className="music-track-picker">
      <select aria-label="Choose a soundscape" value={trackId} onChange={event => setTrackId(event.target.value)}>
        {MUSIC_TRACKS.map(track => <option key={track.id} value={track.id}>{track.title} · {track.kind}</option>)}
      </select>
    </div>
  </div>;
}

export function Joystick({ controlsRef }) {
  const padRef = useRef(null);
  const active = useRef(false);
  const update = (event) => {
    if (!padRef.current) return;
    const rect = padRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const radius = rect.width * 0.34;
    const dx = event.clientX - cx;
    const dy = event.clientY - cy;
    const length = Math.max(1, Math.hypot(dx, dy));
    const scale = Math.min(1, radius / length);
    controlsRef.current.joystick = { x: (dx * scale) / radius, y: (dy * scale) / radius };
    const knob = padRef.current.querySelector('.joystick-knob');
    if (knob) knob.style.transform = `translate(${dx * scale}px, ${dy * scale}px)`;
  };
  const release = () => {
    active.current = false;
    controlsRef.current.joystick = { x: 0, y: 0 };
    const knob = padRef.current?.querySelector('.joystick-knob');
    if (knob) knob.style.transform = 'translate(0, 0)';
  };
  return <div className="mobile-controls hud-interactive">
    <div className="joystick-wrap">
      <div className="joystick-pad" ref={padRef}
        onPointerDown={event => { active.current = true; event.currentTarget.setPointerCapture(event.pointerId); update(event); }}
        onPointerMove={event => { if (active.current) update(event); }}
        onPointerUp={release} onPointerCancel={release}>
        <div className="joystick-crosshair" /><div className="joystick-knob" />
      </div>
      <span>MOVE</span>
    </div>
    <button className="run-touch" onPointerDown={() => { controlsRef.current.keys.shift = true; }} onPointerUp={() => { controlsRef.current.keys.shift = false; }} onPointerCancel={() => { controlsRef.current.keys.shift = false; }}><Wind size={17} /> RUN</button>
  </div>;
}

export function GameHud({ xp, level, progress, nearby, onInteract, onNotebook, onSettings, timeOfDay, weather, controlsRef, musicProps }) {
  const WeatherIcon = weatherIcon[weather] || Sun;
  return <div className="hud-layer">
    <header className="topbar">
      <div className="brand-lockup">
        <div className="brand-mark"><span /><span /><span /></div>
        <div><div className="brand-name">HAVENWOOD</div><div className="brand-tagline">a quieter kind of progress</div></div>
      </div>
      <div className="topbar-right hud-interactive">
        <div className="world-status"><WeatherIcon size={15} /><span>{weather === 'clear' ? 'Clear skies' : weather[0].toUpperCase() + weather.slice(1)}</span><i /> <span>{formatHour(timeOfDay)}</span></div>
        <button className="round-control" onClick={onSettings} aria-label="Open settings"><Settings2 size={18} /></button>
      </div>
    </header>

    <aside className="progress-card hud-interactive">
      <div className="progress-top"><div className="level-emblem"><Sparkles size={17} /></div><div><span className="eyebrow">YOUR JOURNEY</span><strong>Level {level}</strong></div><span className="xp-count">{xp} XP</span></div>
      <div className="xp-track"><span style={{ width: `${progress}%` }} /></div>
      <div className="progress-bottom"><span>{progress} / 100 to next level</span><span>{100 - progress} XP left</span></div>
      <div className="explore-tip"><Compass size={14} /><span>Wander a little. Find a little.</span></div>
    </aside>

    <div className="bottom-left-tools hud-interactive">
      <button className="notebook-button" onClick={onNotebook}><span className="notebook-icon"><BookOpen size={17} /></span><span><strong>Notebook</strong><small>Tasks · Focus · Habits</small></span><kbd>E</kbd></button>
    </div>

    <div className="bottom-center-hint"><Footprints size={14} /><span>WASD to wander</span><i /> <span>Drag to look around</span><i /> <span>Shift to run</span></div>

    {nearby && <div className="interaction-prompt hud-interactive"><span className="keycap">E</span><span>{nearby.label}</span><button onClick={onInteract}>Interact</button></div>}
    <div className="hud-music"><MusicPlayer {...musicProps} /></div>
    <Joystick controlsRef={controlsRef} />
  </div>;
}

function formatHour(value) {
  const hour = Math.floor(value) % 24;
  const minutes = Math.round((value - Math.floor(value)) * 60);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  return `${hour % 12 || 12}:${minutes.toString().padStart(2, '0')} ${suffix}`;
}

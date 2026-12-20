import React from 'react';
import { X, Sun, CloudRain, Snowflake, CloudFog, Sparkles, Monitor, Volume2 } from 'lucide-react';

const weatherOptions = [
  { id: 'clear', label: 'Clear', icon: Sun },
  { id: 'rain', label: 'Rain', icon: CloudRain },
  { id: 'fog', label: 'Fog', icon: CloudFog },
  { id: 'snow', label: 'Snow', icon: Snowflake }
];

export default function SettingsPanel({ visible, onClose, settings, setSettings }) {
  if (!visible) return null;
  const update = (key, value) => setSettings(previous => ({ ...previous, [key]: value }));
  return <div className="modal-scrim" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="settings-panel glass-panel" role="dialog" aria-modal="true" aria-label="World settings">
      <div className="panel-topline">
        <div className="panel-heading"><div className="panel-icon"><Sparkles size={18} /></div><div><span className="eyebrow">MAKE YOURSELF AT HOME</span><h2>World settings</h2></div></div>
        <button className="icon-button close-button" onClick={onClose} aria-label="Close settings"><X size={19} /></button>
      </div>
      <div className="settings-content">
        <div className="setting-block">
          <div className="setting-title"><Monitor size={16} /><div><strong>Graphics quality</strong><span>Choose a comfortable level for your device.</span></div></div>
          <div className="segmented-options">
            {['low', 'medium', 'high'].map(value => <button key={value} className={settings.quality === value ? 'selected' : ''} onClick={() => update('quality', value)}>{value[0].toUpperCase() + value.slice(1)}</button>)}
          </div>
        </div>
        <div className="setting-block">
          <div className="setting-title"><Sun size={16} /><div><strong>Time of day</strong><span>{settings.autoCycle ? 'The valley is following its natural rhythm.' : 'Choose the light you like best.'}</span></div></div>
          <div className="range-row"><span>6 AM</span><input type="range" min="0" max="24" step="0.5" value={settings.timeOfDay} onChange={event => update('timeOfDay', Number(event.target.value))} disabled={settings.autoCycle} /><span>12 AM</span></div>
          <div className="setting-foot"><span className="time-value">{formatHour(settings.timeOfDay)}</span><label className="switch-label"><input type="checkbox" checked={settings.autoCycle} onChange={event => update('autoCycle', event.target.checked)} /><span className="switch" /> Auto cycle</label></div>
        </div>
        <div className="setting-block">
          <div className="setting-title"><CloudRain size={16} /><div><strong>Weather</strong><span>Set the mood of the valley.</span></div></div>
          <div className="weather-options">{weatherOptions.map(({ id, label, icon: Icon }) => <button key={id} className={settings.weather === id ? 'selected' : ''} onClick={() => update('weather', id)}><Icon size={17} /><span>{label}</span></button>)}</div>
        </div>
        <div className="setting-block setting-toggle-row">
          <div className="setting-title"><Sparkles size={16} /><div><strong>Ambient effects</strong><span>Particles and soft atmospheric details.</span></div></div>
          <label className="switch-label"><input type="checkbox" checked={settings.effects} onChange={event => update('effects', event.target.checked)} /><span className="switch" /></label>
        </div>
        <div className="setting-block">
          <div className="setting-title"><Volume2 size={16} /><div><strong>Movement sensitivity</strong><span>Adjust the camera drag response.</span></div></div>
          <div className="range-row"><span>Soft</span><input type="range" min="0.5" max="1.8" step="0.1" value={settings.sensitivity} onChange={event => update('sensitivity', Number(event.target.value))} /><span>Quick</span></div>
        </div>
      </div>
      <div className="settings-bottom"><span>Changes are saved automatically.</span><button className="primary-action" onClick={onClose}>All set</button></div>
    </section>
  </div>;
}

function formatHour(value) {
  const hour = Math.floor(value) % 24;
  const minutes = Math.round((value - Math.floor(value)) * 60);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const display = hour % 12 || 12;
  return `${display}:${minutes.toString().padStart(2, '0')} ${suffix}`;
}

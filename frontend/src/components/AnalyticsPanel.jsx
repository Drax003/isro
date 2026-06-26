import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, AlertTriangle } from 'lucide-react';
import './AnalyticsPanel.css';

const mockChartData = [
  { name: 'Oct 01', hcho: 3.2 },
  { name: 'Oct 08', hcho: 3.8 },
  { name: 'Oct 15', hcho: 5.1 },
  { name: 'Oct 22', hcho: 8.4 },
  { name: 'Oct 29', hcho: 12.1 },
  { name: 'Nov 05', hcho: 14.5 },
  { name: 'Nov 12', hcho: 9.2 },
];

export default function AnalyticsPanel({ currentDate }) {
  const isHighAlert = currentDate.startsWith('2023-11');
  
  return (
    <div className="analytics-panel glass-panel">
      <div className="panel-header">
        <h2>Regional Insights</h2>
        <p>Punjab & Haryana Sector</p>
      </div>

      <div className="stat-card">
        <span className="stat-title">Avg Column Density</span>
        <div className="stat-value">
          {isHighAlert ? '14.5' : '4.2'} <span style={{fontSize: '1rem', color: 'var(--text-muted)'}}>x10¹⁵ molec/cm²</span>
        </div>
        <div className={`stat-trend ${isHighAlert ? 'trend-up' : 'trend-down'}`}>
          <TrendingUp size={16} />
          <span>{isHighAlert ? '+245%' : '-12%'} vs Last Month</span>
        </div>
      </div>

      {isHighAlert && (
        <div className="stat-card" style={{borderColor: 'var(--hazard-ext)', background: 'rgba(239, 68, 68, 0.1)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--hazard-ext)'}}>
            <AlertTriangle size={20} />
            <span style={{fontWeight: 600}}>Anomaly Alert</span>
          </div>
          <p style={{fontSize: '0.875rem', marginTop: '4px'}}>
            HCHO levels are +2σ above seasonal baselines. Correlates strongly with active VIIRS thermal anomalies.
          </p>
        </div>
      )}

      <div>
        <h3 style={{fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '8px'}}>30-Day Trend</h3>
        <div className="chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{background: 'var(--bg-secondary)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff'}}
                itemStyle={{color: '#fff'}}
              />
              <Line type="monotone" dataKey="hcho" stroke="var(--accent-cyan)" strokeWidth={3} dot={{r: 4, fill: 'var(--accent-cyan)'}} activeDot={{r: 6}} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="legend">
        <h3 style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>Hazard Levels</h3>
        <div className="legend-item">
          <div className="color-box" style={{background: 'var(--hazard-low)'}}></div>
          <span>Low (&lt; 5.0)</span>
        </div>
        <div className="legend-item">
          <div className="color-box" style={{background: 'var(--hazard-mod)'}}></div>
          <span>Moderate (5.0 - 8.0)</span>
        </div>
        <div className="legend-item">
          <div className="color-box" style={{background: 'var(--hazard-elev)'}}></div>
          <span>Elevated (8.0 - 12.0)</span>
        </div>
        <div className="legend-item">
          <div className="color-box" style={{background: 'var(--hazard-ext)'}}></div>
          <span>Extreme (&gt; 12.0)</span>
        </div>
      </div>
    </div>
  );
}

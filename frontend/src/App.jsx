import { useState, useEffect } from 'react';
import MapComponent from './components/MapComponent';
import AnalyticsPanel from './components/AnalyticsPanel';
import './App.css';

function App() {
  const [currentDate, setCurrentDate] = useState('2023-11-01');
  const [hchoData, setHchoData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Generate a mock array of dates for the slider (Oct - Nov)
  const dates = [];
  for (let m = 10; m <= 11; m++) {
    for (let d = 1; d <= 30; d++) {
      dates.push(`2023-${m.toString().padStart(2, '0')}-${d.toString().padStart(2, '0')}`);
    }
  }

  const handleSliderChange = (e) => {
    setCurrentDate(dates[e.target.value]);
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/hcho/grid?date=${currentDate}`);
        const data = await response.json();
        setHchoData(data);
      } catch (error) {
        console.error("Failed to fetch HCHO data:", error);
      }
      setLoading(false);
    };
    
    fetchData();
  }, [currentDate]);

  return (
    <div className="app-container">
      <div className="map-container">
        <MapComponent data={hchoData} />
      </div>
      
      <div className="overlay-container">
        <div className="header">
          <div className="title-panel glass-panel">
            <h1 className="text-gradient">Aura HCHO Monitor</h1>
            <p>Spatio-Temporal VOC & Biomass Burning Tracker</p>
          </div>
        </div>

        <div className="bottom-section">
          <AnalyticsPanel currentDate={currentDate} />
          
          <div className="timeline-panel glass-panel">
            <div className="timeline-controls">
              <span className="date-display">{currentDate}</span>
              <input 
                type="range" 
                min="0" 
                max={dates.length - 1} 
                value={dates.indexOf(currentDate)} 
                onChange={handleSliderChange}
                className="timeline-slider"
              />
              <button className="btn-primary" onClick={() => {
                // Play/Pause mock
              }}>
                {loading ? 'Loading...' : 'Play'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;

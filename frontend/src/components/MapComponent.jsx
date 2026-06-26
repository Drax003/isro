import React, { useMemo } from 'react';
import DeckGL from '@deck.gl/react';
import { HeatmapLayer } from '@deck.gl/aggregation-layers';
import { ScatterplotLayer } from '@deck.gl/layers';
import { Map } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

const INITIAL_VIEW_STATE = {
  longitude: 78.9629,
  latitude: 22.5937,
  zoom: 4.5,
  pitch: 0,
  bearing: 0
};

// Dark matter style
const MAP_STYLE = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json';

export default function MapComponent({ data }) {
  
  const layers = useMemo(() => {
    if (!data || !data.points) return [];

    return [
      new HeatmapLayer({
        id: 'hcho-heatmap',
        data: data.points,
        getPosition: d => [d.lon, d.lat],
        getWeight: d => d.val,
        radiusPixels: 60,
        intensity: 2,
        threshold: 0.05,
        colorRange: [
          [52, 211, 153, 50],  // Low (Green, very transparent)
          [251, 191, 36, 120], // Mod (Yellow)
          [249, 115, 22, 180], // Elev (Orange)
          [239, 68, 68, 255]   // Ext (Red, solid)
        ]
      }),
      // Overlay pulsing rings for intense anomalies
      new ScatterplotLayer({
        id: 'anomaly-markers',
        data: data.points.filter(d => d.val > 12.0),
        getPosition: d => [d.lon, d.lat],
        getLineColor: [255, 50, 50, 255],
        lineWidthMinPixels: 3,
        getRadius: 25000, // 25km ring
        stroked: true,
        filled: false,
        pickable: true
      })
    ];
  }, [data]);

  const getTooltip = ({object, layer}) => {
    if (!object) return null;
    if (layer.id === 'anomaly-markers') {
      return `⚠️ Extreme Hotspot Detected\nHCHO Level: ${object.val} x10¹⁵\nLat: ${object.lat}, Lon: ${object.lon}`;
    }
    return null;
  };

  return (
    <DeckGL
      initialViewState={INITIAL_VIEW_STATE}
      controller={true}
      layers={layers}
      getTooltip={getTooltip}
      getCursor={() => 'crosshair'}
    >
      <Map mapStyle={MAP_STYLE} />
    </DeckGL>
  );
}

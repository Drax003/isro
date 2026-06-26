import numpy as np
from datetime import datetime, timedelta

def generate_mock_hcho_grid(date_str: str):
    """
    Generates a synthetic grid of HCHO concentration covering India.
    Bounding box approximately: Lat [8, 38], Lon [68, 98]
    Resolution: 0.05 degrees (approx 600 x 600 grid cells).
    Returns a dict with metadata and 2D array of values.
    """
    # Grid dimensions (approx)
    lat_min, lat_max = 8.0, 38.0
    lon_min, lon_max = 68.0, 98.0
    res = 0.05
    
    lats = np.arange(lat_min, lat_max, res)
    lons = np.arange(lon_min, lon_max, res)
    
    # Base concentration everywhere (molec/cm^2 * 1e15 for scaling)
    base_hcho = np.random.normal(3.0, 0.5, (len(lats), len(lons)))
    
    # Add localized hotspots simulating stubble burning in Punjab/Haryana (Lat: ~29-31, Lon: ~74-77)
    # in Oct/Nov
    target_date = datetime.strptime(date_str, "%Y-%m-%d")
    
    # We create a Gaussian hot spot
    if target_date.month in [10, 11]:
        lat_center, lon_center = 30.0, 75.5
        lat_idx = np.abs(lats - lat_center).argmin()
        lon_idx = np.abs(lons - lon_center).argmin()
        
        y, x = np.ogrid[-lat_idx:len(lats)-lat_idx, -lon_idx:len(lons)-lon_idx]
        sigma = 15.0 # spatial spread in grid cells
        mask = np.exp(-(x*x + y*y) / (2.*sigma*sigma))
        
        # Add high concentration spike
        hotspot_intensity = np.random.normal(15.0, 2.0)
        base_hcho += hotspot_intensity * mask

    # Create array of points (downsampled to save bandwidth for the prototype)
    points = []
    
    # We will sample every 4th point for speed (0.2 degree res for points)
    for i in range(0, len(lats), 4):
        for j in range(0, len(lons), 4):
            val = base_hcho[i, j]
            # Only send points above a certain threshold to keep payload small
            if val > 3.5:
                points.append({
                    "lat": round(float(lats[i]), 3),
                    "lon": round(float(lons[j]), 3),
                    "val": round(float(val), 2)
                })

    return {
        "date": date_str,
        "bbox": [lon_min, lat_min, lon_max, lat_max],
        "points": points
    }

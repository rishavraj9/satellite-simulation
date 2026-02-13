# simulation/orbit_utils.py
from sgp4.api import Satrec
from sgp4.api import jday
from datetime import datetime, timedelta
import numpy as np

def propagate_tle(line1, line2, duration_min=60, step_sec=30):
    """
    Propagate satellite position using TLE and SGP4 model.
    Returns list of [time, x, y, z] positions in kilometers (ECI frame).
    """
    sat = Satrec.twoline2rv(line1, line2)
    positions = []

    now = datetime.utcnow()
    for t in range(0, duration_min * 60, step_sec):
        time = now + timedelta(seconds=t)
        jd, fr = jday(time.year, time.month, time.day, time.hour, time.minute, time.second + time.microsecond * 1e-6)
        e, r, v = sat.sgp4(jd, fr)  # e = error, r = position (km), v = velocity (km/s)
        if e == 0:
            positions.append({
                "time": time.isoformat(),
                "x": r[0], "y": r[1], "z": r[2],
                "vx": v[0], "vy": v[1], "vz": v[2]
            })
    return positions

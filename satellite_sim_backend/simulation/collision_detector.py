import numpy as np

def compute_distance(sat1, sat2):
    r1 = np.array([sat1["x"], sat1["y"], sat1["z"]])
    r2 = np.array([sat2["x"], sat2["y"], sat2["z"]])
    return np.linalg.norm(r1 - r2)

def check_collision(sat1_positions, sat2_positions, threshold_km=5.0):
    min_distance = float('inf')
    closest_time = None

    for s1, s2 in zip(sat1_positions, sat2_positions):
        d = compute_distance(s1, s2)

        if d < min_distance:
            min_distance = d
            closest_time = s1["time"]

    return {
        "collision": bool(min_distance <= threshold_km),  # convert numpy.bool_ → Python bool
        "min_distance_km": float(min_distance),           # convert numpy.float → float
        "closest_time": str(closest_time)                 # ensure string
    }

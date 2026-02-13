import random
import pandas as pd
import numpy as np

def generate_sample():
    # Random but controlled values
    min_distance = np.random.exponential(scale=50)  # km
    relative_speed = np.random.uniform(0.1, 15)     # km/s
    altitude_diff = np.random.uniform(0, 200)       # km
    time_to_closest = np.random.uniform(0, 3600)    # seconds

    # Label logic
    if min_distance < 1:
        risk = 2   # HIGH
    elif min_distance < 5:
        risk = 1   # MEDIUM
    else:
        risk = 0   # SAFE

    return {
        "min_distance_km": min_distance,
        "relative_speed_kms": relative_speed,
        "altitude_diff_km": altitude_diff,
        "time_to_closest_sec": time_to_closest,
        "risk": risk
    }

rows = [generate_sample() for _ in range(15000)]
df = pd.DataFrame(rows)

df.to_csv("collision_large_dataset.csv", index=False)
print("Large dataset created:", df.shape)

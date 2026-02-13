# app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import math
import joblib
from simulation.orbit_utils import propagate_tle

app = Flask(__name__)
CORS(app)

model = joblib.load("training/collision_risk_model.pkl")
print("ML model loaded")

EARTH_RADIUS_KM = 6371.0

def ecef_to_lla(x, y, z):
    lon = math.degrees(math.atan2(y, x))
    hyp = math.sqrt(x*x + y*y)
    lat = math.degrees(math.atan2(z, hyp))
    alt = math.sqrt(x*x + y*y + z*z) - EARTH_RADIUS_KM
    return lat, lon, alt

@app.route("/api/simulate", methods=["POST"])
def simulate():
    data = request.json
    tle1 = data["tle1"]
    tle2 = data["tle2"]
    duration = int(data.get("duration", 120))

    sat1 = propagate_tle(tle1[0], tle1[1], duration)
    sat2 = propagate_tle(tle2[0], tle2[1], duration)

    timeline = []

    for i in range(min(len(sat1), len(sat2))):
        p1, p2 = sat1[i], sat2[i]

        lat1, lon1, alt1 = ecef_to_lla(p1["x"], p1["y"], p1["z"])
        lat2, lon2, alt2 = ecef_to_lla(p2["x"], p2["y"], p2["z"])

        dist = math.sqrt(
            (p1["x"] - p2["x"])**2 +
            (p1["y"] - p2["y"])**2 +
            (p1["z"] - p2["z"])**2
        )

        features = [[dist, 1.5, abs(alt1-alt2), duration-i]]
        proba = model.predict_proba(features)[0]
        risk_id = int(proba.argmax())

        timeline.append({
            "time": i,
            "distance_km": dist,
            "risk": ["SAFE", "MEDIUM", "HIGH"][risk_id],
            "confidence": float(proba[risk_id]),
            "sat1": {"lat": lat1, "lon": lon1, "alt": alt1},
            "sat2": {"lat": lat2, "lon": lon2, "alt": alt2}
        })

    return jsonify({"timeline": timeline})

if __name__ == "__main__":
    app.run(debug=True)

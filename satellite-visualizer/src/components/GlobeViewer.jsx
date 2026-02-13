import React, { useEffect, useRef, useState } from "react";
import { Viewer, Entity } from "resium";
import * as Cesium from "cesium";

Cesium.Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiIzN2JhNWNlZC1mZjRjLTQ2M2QtOGExZC1iMDhjNmRhMWNjNjQiLCJpZCI6MzU2OTUzLCJpYXQiOjE3NjIyNDc3Mzd9.w5OPVJiifqB6eqn0DIMx7GXXQ3FwZXu3-EGUOwDR-r8";

export default function GlobeViewer() {
  const viewerRef = useRef(null);
  const [timeline, setTimeline] = useState([]);
  const [index, setIndex] = useState(0);

  // STEP 5.1 — Collision Intelligence State
  const [collisionInfo, setCollisionInfo] = useState({
    distance: null,
    risk: "SAFE"
  });

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/simulate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tle1: [
          "1 25544U 98067A   20344.54166667  .00001264  00000-0  29621-4 0  9993",
          "2 25544  51.6431  23.9264 0003471  30.0674  62.4283 15.49173926256316"
        ],
        tle2: [
          "1 43013U 17073A   20344.81250000  .00000034  00000-0  16286-4 0  9992",
          "2 43013  97.6460  49.1028 0013792  37.7537 322.4704 14.96178056164704"
        ],
        tle3: [
          "1 25545U 98067B   20344.54166667  .00001260  00000-0  29600-4 0  9991",
          "2 25545  51.6432  23.9266 0003475  30.0678  62.4287 15.49173926256318"
        ],
        duration: 240
      })
    })
      .then(res => res.json())
      .then(data => setTimeline(data.timeline))
      .catch(console.error);
  }, []);

  // STEP 5.2 — Compute real-time distance between satellites
  // STEP B3 — Pairwise Collision Detection (N Satellites)
  useEffect(() => {
    if (timeline.length === 0) return;

    const step = timeline[index];
    if (!step?.satellites || step.satellites.length < 2) return;

    let minDistance = Infinity;
    let closestPair = null;

    // Convert all satellites to Cartesian3
    const cartesianSats = step.satellites.map(sat => ({
      id: sat.id,
      position: Cesium.Cartesian3.fromDegrees(
        sat.lon,
        sat.lat,
        sat.alt * 1000
      )
    }));

    // Pairwise comparison (N²)
    for (let i = 0; i < cartesianSats.length; i++) {
      for (let j = i + 1; j < cartesianSats.length; j++) {
        const d = Cesium.Cartesian3.distance(
          cartesianSats[i].position,
          cartesianSats[j].position
        );

        if (d < minDistance) {
          minDistance = d;
          closestPair = {
            a: cartesianSats[i].position,
            b: cartesianSats[j].position
          };
        }
      }
    }

    // Risk classification
    let risk = "SAFE";
    if (minDistance < 500) risk = "HIGH";
    else if (minDistance < 2000) risk = "WARNING";

    // Update collision intelligence state
    setCollisionInfo({
      distance: minDistance,
      risk,
      closestPair
    });

  }, [index, timeline]);





  if (timeline.length === 0) {
    return <p>Loading simulation…</p>;
  }

  const step = timeline[index];

  const sat1 = Cesium.Cartesian3.fromDegrees(
    step.sat1.lon,
    step.sat1.lat,
    step.sat1.alt * 1000
  );

  const sat2 = Cesium.Cartesian3.fromDegrees(
    step.sat2.lon,
    step.sat2.lat,
    step.sat2.alt * 1000
  );

  // STEP 5.3 — Map collision risk to color
  const getRiskColor = () => {
    if (collisionInfo.risk === "HIGH") return Cesium.Color.RED;
    if (collisionInfo.risk === "WARNING") return Cesium.Color.ORANGE;
    return Cesium.Color.GREEN;
  };


  return (
    <>
      {collisionInfo.distance && (
        <div
          style={{
            position: "absolute",
            top: 10,
            left: "50%",
            transform: "translateX(-50%)",
            padding: "10px 20px",
            background:
              collisionInfo.risk === "HIGH"
                ? "red"
                : collisionInfo.risk === "WARNING"
                  ? "orange"
                  : "green",
            color: "white",
            fontWeight: "bold",
            zIndex: 1000,
            borderRadius: "6px"

          }}
        >
          {collisionInfo.risk === "HIGH" && "🚨 COLLISION RISK!"}
          {collisionInfo.risk === "WARNING" && "⚠️ CLOSE APPROACH"}
          {collisionInfo.risk === "SAFE" && "✅ SAFE DISTANCE"} | Distance:{" "}
          {(collisionInfo.distance / 1000).toFixed(2)} km
        </div>
      )}

      <Viewer full ref={viewerRef}>

        {/* Satellite A */}
        <Entity
          position={sat1}
          point={{
            pixelSize: 10,
            color: getRiskColor()
          }}
        />

        {/* Satellite B */}
        <Entity
          position={sat2}
          point={{
            pixelSize: 10,
            color: getRiskColor()
          }}
        />

        {/* Warning line (only when not SAFE) */}
        {collisionInfo.risk !== "SAFE" && (
          <Entity
            polyline={{
              positions: [sat1, sat2],
              width: 3,
              material:
                collisionInfo.risk === "HIGH"
                  ? Cesium.Color.RED
                  : Cesium.Color.ORANGE
            }}
          />
        )}

      </Viewer>


      <div style={{
        position: "absolute",
        bottom: 20,
        left: "50%",
        transform: "translateX(-50%)",
        width: "60%"
      }}>
        <input
          type="range"
          min="0"
          max={timeline.length - 1}
          value={index}
          onChange={e => setIndex(Number(e.target.value))}
          style={{ width: "100%" }}
        />
        <p align="center">
          Risk: <b>{collisionInfo.risk}</b> | Confidence: {(step.confidence * 100).toFixed(1)}%
        </p>
      </div>
    </>
  );
}

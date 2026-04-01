# 🚀 Satellite Collision Prediction & Visualization System

> 🌍 A real-time 3D system that simulates satellite motion, predicts collision risks, and provides intelligent alerts for space safety.

---

## Why This Project Matters

With the rapid growth of satellites and space debris, **collision risk in orbit is a serious global challenge**.

This project simulates a **Space Situational Awareness (SSA) system** similar to those used by:

* NASA
* ISRO
* ESA

💡 It helps in:

* Predicting satellite collisions
* Monitoring orbital traffic
* Supporting decision-making for maneuvering

---

## What This System Does

✔ Simulates 20+ satellites in the same orbit
✔ Tracks a target satellite (ISRO)
✔ Predicts closest approach & collision time
✔ Displays alerts (SAFE / WARNING / COLLISION)
✔ Visualizes everything on a 3D Earth 🌍
✔ Provides real-time telemetry & dashboard

---

## 🏗️ System Architecture

```
            +----------------------+
            |   Flask Backend      |
            |  (Simulation Engine) |
            +----------+-----------+
                       |
                       ↓
            +----------------------+
            |   REST API           |
            |  /api/simulate       |
            +----------+-----------+
                       |
                       ↓
            +----------------------+
            |   React Frontend     |
            |  (UI + Logic)        |
            +----------+-----------+
                       |
                       ↓
            +----------------------+
            |   CesiumJS Globe     |
            |  (3D Visualization)  |
            +----------------------+
```

---

## ⚙️ Tech Stack

### Frontend

* React.js
* CesiumJS (3D Earth rendering)
* Resium

### Backend

* Python
* Flask
* Flask-CORS

### Core Concepts

* Orbital Simulation (circular model)
* Time-based modeling
* Collision detection (distance algorithm)

---

## 🚀 Key Features

### Orbital Simulation

* 20+ satellites in **same orbit**
* Same direction movement
* Continuous real-time animation

---

### ISRO-Focused Tracking

* Tracks a specific satellite (ISRO)
* Calculates closest object in orbit

---

### Smart Alert System

| Status       | Color  | Meaning          |
| ------------ | ------ | ---------------- |
| 🟢 SAFE      | Green  | No risk          |
| 🟠 WARNING   | Orange | Close proximity  |
| 🔴 COLLISION | Red    | Immediate danger |

---

### Time-Based Prediction

* Simulation starts from **t = 0**
* Shows:

  * Current time (in days)
  * Collision time (in days)

---

### Dashboard & Telemetry

* Satellite details:

  * Latitude / Longitude
  * Altitude
* Telemetry:

  * Speed
  * Signal strength
* Satellite table

---

## Project Preview

### 3D Orbit Visualization

![Globe](./screenshots/globe.png)

### Collision Detection

![Collision](./screenshots/collision.png)

### Dashboard Panel

![Dashboard](./screenshots/dashboard.png)

---

## How It Works

1. Backend simulates satellite positions over time
2. Generates timeline data
3. Calculates closest satellite to ISRO
4. Detects collision time
5. Frontend fetches data via API
6. Cesium renders satellites on globe
7. UI updates alerts dynamically

---

## Setup Instructions

### 🔹 Backend

```bash
cd backend
pip install flask flask-cors
python app.py
```

---

### 🔹 Frontend

```bash
cd satellite-visualizer
npm install
npm start
```

---

##  API Example

```json
{
  "timeline": [...],
  "collision_time": 172800
}
```

---

## Limitations

* Simplified orbital physics
* No real satellite data (TLE yet)
* Approximate collision detection

---

## Future Scope

* 🌐 Real satellite data (TLE + SGP4)
* 🤖 AI-based prediction
* 🔗 Blockchain logging
* 🛰️ Autonomous collision avoidance
* 📊 Advanced analytics

---

## Real-World Impact

This project aligns with:

* Space Situational Awareness (SSA)
* Satellite Traffic Management
* Aerospace Safety Systems

---

##  Author

**Rishav Raj**
Electronics & Telecommunication Engineering

---

## ⭐ Show Your Support

If you found this project useful:

1. Star ⭐ this repository
2. Share with others

---

## Final Note

This project demonstrates how modern web technologies + simulation logic can be combined to build **next-generation space safety systems**.

---

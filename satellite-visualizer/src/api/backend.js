export async function simulateCollision(tle1, tle2, duration = 60, step = 1) {
  const response = await fetch("http://127.0.0.1:5000/api/simulate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      tle1,
      tle2,
      duration,
      step
    })
  });

  if (!response.ok) {
    throw new Error("Simulation API request failed");
  }

  return response.json();
}

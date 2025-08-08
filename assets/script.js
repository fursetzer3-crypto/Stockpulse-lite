// Minimal client-side logic: clock + demo API ping for time
const statusEl = document.getElementById('status');
const lastEl = document.getElementById('lastUpdated');
const btn = document.getElementById('refreshBtn');

async function refresh() {
  statusEl.textContent = 'Refreshing…';
  try {
    // Use a public time API to prove live network + avoid CORS headaches
    const res = await fetch('https://worldtimeapi.org/api/timezone/America/New_York');
    if (!res.ok) throw new Error('Time API error');
    const data = await res.json();
    const ts = new Date(data.datetime);
    lastEl.textContent = ts.toLocaleString();
    statusEl.textContent = 'Live ✔';
  } catch (e) {
    statusEl.textContent = 'Online, but time API failed — still serving static ✔';
  }
}

// Manual refresh
btn.addEventListener('click', refresh);

// Auto every 30 minutes
setInterval(refresh, 30 * 60 * 1000);

// First run
refresh();

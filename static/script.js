/* ═══════════════════════════════════════════════
   BioGuard – Frontend Logic (Vanilla JS)
   ═══════════════════════════════════════════════ */

// ─── Navigation ─────────────────────────────────
const pages = ["dashboard", "predict", "biosecurity", "checklist", "alerts", "assistant"];
let currentPage = "dashboard";

function navigate(page) {
  currentPage = page;
  pages.forEach(p => {
    const el = document.getElementById("page-" + p);
    const nav = document.getElementById("nav-" + p);
    if (el) el.classList.toggle("active", p === page);
    if (nav) nav.classList.toggle("active", p === page);
  });
  // Close mobile sidebar
  document.querySelector(".sidebar").classList.remove("open");
  // Load data
  if (page === "dashboard") loadDashboard();
  if (page === "biosecurity") loadBiosecurity();
  if (page === "checklist") loadChecklist();
  if (page === "alerts") loadAlerts();
}

function toggleSidebar() {
  document.querySelector(".sidebar").classList.toggle("open");
}

// ─── SVG Icons (inline) ─────────────────────────
const icons = {
  shield: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/></svg>`,
  activity: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"/></svg>`,
  brain: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/></svg>`,
  clipboard: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/></svg>`,
  bell: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>`,
  chat: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`,
  menu: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  send: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
  droplets: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>`,
  users: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  animals: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z"/></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  warning: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
};

// ─── Dashboard ──────────────────────────────────
async function loadDashboard() {
  try {
    const res = await fetch("/api/dashboard");
    const d = await res.json();
    document.getElementById("metric-total").textContent = d.totalAnimals.toLocaleString();
    document.getElementById("metric-healthy").textContent = d.healthyCount.toLocaleString();
    document.getElementById("metric-sick").textContent = d.sickCount;
    document.getElementById("metric-bioscore").textContent = d.biosecurityScore + "/100";

    // Chart
    const chartEl = document.getElementById("health-chart");
    chartEl.innerHTML = "";
    const maxVal = Math.max(...d.healthTrend.map(t => t.healthy));
    d.healthTrend.forEach(t => {
      const group = document.createElement("div");
      group.className = "chart-bar-group";
      group.innerHTML = `
        <div class="chart-bars">
          <div class="chart-bar healthy" style="height:${(t.healthy / maxVal) * 160}px" title="Healthy: ${t.healthy}"></div>
          <div class="chart-bar sick" style="height:${(t.sick / maxVal) * 160}px" title="Sick: ${t.sick}"></div>
        </div>
        <span class="chart-label">${t.date}</span>`;
      chartEl.appendChild(group);
    });

    // Alerts
    const alertsEl = document.getElementById("dashboard-alerts");
    alertsEl.innerHTML = "";
    d.recentAlerts.forEach(a => {
      alertsEl.innerHTML += `
        <div class="alert-item">
          <div class="alert-dot ${a.severity}"></div>
          <div class="alert-content">
            <div class="alert-title">${a.title}</div>
            <div class="alert-time">${a.time}</div>
          </div>
          <span class="alert-badge ${a.severity}">${a.severity}</span>
        </div>`;
    });
  } catch (e) { console.error("Dashboard load error:", e); }
}

// ─── Biosecurity ────────────────────────────────
async function loadBiosecurity() {
  try {
    const res = await fetch("/api/biosecurity");
    const d = await res.json();
    drawGauge(d.overall);
    const container = document.getElementById("bio-factors");
    container.innerHTML = "";
    const iconMap = { droplets: icons.droplets, users: icons.users, clipboard: icons.clipboard };
    d.factors.forEach(f => {
      container.innerHTML += `
        <div class="factor-item">
          <div class="factor-icon">${iconMap[f.icon] || icons.shield}</div>
          <div class="factor-info">
            <span class="factor-label">${f.label}</span>
            <span class="factor-score">${f.score}/100</span>
            <div class="progress-bar-wrap" style="margin-top:6px">
              <div class="progress-bar-fill" style="width:${f.score}%"></div>
            </div>
          </div>
        </div>`;
    });
  } catch (e) { console.error("Biosecurity load error:", e); }
}

function drawGauge(score) {
  const r = 80, c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;
  let color = score >= 80 ? "#2d7a4f" : score >= 50 ? "#e8a317" : "#dc3545";
  document.getElementById("gauge-area").innerHTML = `
    <svg class="gauge-svg" viewBox="0 0 200 200">
      <circle class="gauge-bg" cx="100" cy="100" r="${r}" />
      <circle class="gauge-fill" cx="100" cy="100" r="${r}" 
        stroke="${color}" 
        stroke-dasharray="${c}" 
        stroke-dashoffset="${offset}"
        transform="rotate(-90 100 100)" />
      <text class="gauge-text" x="100" y="105">${score}</text>
      <text class="gauge-label" x="100" y="125">out of 100</text>
    </svg>`;
}

// ─── Predict ────────────────────────────────────
let selectedSymptoms = [];
const symptomsList = ["Coughing", "Diarrhea", "Lethargy", "Loss of appetite", "Swelling", "Discharge", "Fever", "Lameness"];

function initPredict() {
  const container = document.getElementById("symptom-chips");
  container.innerHTML = "";
  symptomsList.forEach(s => {
    const chip = document.createElement("button");
    chip.className = "symptom-chip";
    chip.textContent = s;
    chip.onclick = () => {
      if (selectedSymptoms.includes(s)) {
        selectedSymptoms = selectedSymptoms.filter(x => x !== s);
        chip.classList.remove("selected");
      } else {
        selectedSymptoms.push(s);
        chip.classList.add("selected");
      }
    };
    container.appendChild(chip);
  });
}

async function runPrediction() {
  const data = {
    feedIntake: parseFloat(document.getElementById("feed-intake").value) || 50,
    waterConsumption: parseFloat(document.getElementById("water-consumption").value) || 50,
    activityLevel: parseFloat(document.getElementById("activity-level").value) || 50,
    animalType: document.getElementById("animal-type").value,
    symptoms: selectedSymptoms,
  };

  try {
    const res = await fetch("/api/predict", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    const r = await res.json();
    const level = r.riskLevel.toLowerCase();
    const resultEl = document.getElementById("prediction-result");
    resultEl.innerHTML = `
      <div class="result-card risk-${level}">
        <div class="result-header">
          <span class="risk-badge ${level}">${r.riskLevel} Risk</span>
          <span style="font-size:14px;color:var(--text-muted)">AI Prediction Result</span>
        </div>
        <div class="result-stats">
          <div class="result-stat">
            <div class="stat-label">Possible Disease</div>
            <div class="stat-value">${r.disease}</div>
          </div>
          <div class="result-stat">
            <div class="stat-label">Confidence</div>
            <div class="stat-value">${r.confidence}%</div>
          </div>
        </div>
        <h4 style="font-size:14px;font-weight:700;margin-bottom:8px">Recommended Actions</h4>
        <ul class="suggestions-list">
          ${r.suggestions.map(s => `<li>${s}</li>`).join("")}
        </ul>
      </div>`;
    resultEl.style.display = "block";
  } catch (e) { console.error("Prediction error:", e); }
}

// ─── Checklist ──────────────────────────────────
let checklistData = [];

async function loadChecklist() {
  try {
    const res = await fetch("/api/checklist");
    checklistData = await res.json();
    renderChecklist();
  } catch (e) { console.error("Checklist load error:", e); }
}

function renderChecklist() {
  const completed = checklistData.filter(i => i.done).length;
  const total = checklistData.length;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  document.getElementById("checklist-count").textContent = `${completed}/${total}`;
  document.getElementById("checklist-pct").textContent = `${pct}% completed`;
  document.getElementById("checklist-progress-bar").style.width = pct + "%";

  const categories = [...new Set(checklistData.map(i => i.category))];
  const container = document.getElementById("checklist-items");
  container.innerHTML = "";

  categories.forEach(cat => {
    let html = `<div class="checklist-category"><h3>${cat}</h3>`;
    checklistData.filter(i => i.category === cat).forEach(item => {
      html += `
        <div class="check-item ${item.done ? 'done' : ''}" onclick="toggleCheck(${item.id})">
          <input type="checkbox" ${item.done ? 'checked' : ''} onclick="event.stopPropagation(); toggleCheck(${item.id})">
          <span>${item.task}</span>
        </div>`;
    });
    html += "</div>";
    container.innerHTML += html;
  });
}

function toggleCheck(id) {
  const item = checklistData.find(i => i.id === id);
  if (item) { item.done = !item.done; renderChecklist(); }
}

// ─── Alerts ─────────────────────────────────────
async function loadAlerts() {
  try {
    const res = await fetch("/api/alerts");
    const alerts = await res.json();
    const container = document.getElementById("alerts-list");
    container.innerHTML = "";
    alerts.forEach(a => {
      container.innerHTML += `
        <div class="alert-item" style="opacity:${a.read ? 0.6 : 1}">
          <div class="alert-dot ${a.severity}"></div>
          <div class="alert-content">
            <div class="alert-title">${a.title}</div>
            <div class="alert-time">${a.time}</div>
          </div>
          <span class="alert-badge ${a.severity}">${a.severity}</span>
        </div>`;
    });
  } catch (e) { console.error("Alerts load error:", e); }
}

// ─── Chat / Assistant ───────────────────────────
const chatMessages = [
  { role: "assistant", content: "Hello! I'm your BioGuard AI Assistant. I can help with disease prevention, biosecurity protocols, and farm management questions. How can I help you today?" },
];

function renderChat() {
  const container = document.getElementById("chat-messages");
  container.innerHTML = "";
  chatMessages.forEach(m => {
    container.innerHTML += `
      <div class="chat-msg ${m.role}">
        <div class="chat-avatar">${m.role === "assistant" ? "🤖" : "👤"}</div>
        <div class="chat-bubble">${m.content}</div>
      </div>`;
  });
  container.scrollTop = container.scrollHeight;
}

async function sendChat() {
  const input = document.getElementById("chat-input");
  const msg = input.value.trim();
  if (!msg) return;

  chatMessages.push({ role: "user", content: msg });
  input.value = "";
  renderChat();

  try {
    const res = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: msg }) });
    const data = await res.json();
    chatMessages.push({ role: "assistant", content: data.reply });
    renderChat();
  } catch (e) {
    chatMessages.push({ role: "assistant", content: "Sorry, I couldn't process that. Please try again." });
    renderChat();
  }
}

// ─── Init ───────────────────────────────────────
document.addEventListener("DOMContentLoaded", () => {
  initPredict();
  renderChat();
  loadDashboard();
});

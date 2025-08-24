// =========================
// Fine Issuance
// =========================
function issueFine(cameraId) {
  const alertItem = [...document.querySelectorAll(".alert-item")]
    .find(item => item.textContent.includes(cameraId));

  if (alertItem) {
    const statusBadge = alertItem.querySelector(".pending, .processing");
    if (statusBadge) {
      statusBadge.textContent = "resolved";
      statusBadge.className = "badge resolved";
    }

    alert(`✅ Fine issued for ${cameraId}`);

    let count = parseInt(document.getElementById("alertCount").textContent);
    document.getElementById("alertCount").textContent = count - 1;

    setTimeout(() => {
      alertItem.style.opacity = "0";
      setTimeout(() => alertItem.remove(), 500);
    }, 1000);
  }
}

// =========================
// Live Stats Simulation
// =========================
function updateStats() {
  const healthEl = document.querySelector(".card.green strong");
  let health = parseFloat(healthEl.textContent.replace("%", ""));
  health = (health + (Math.random() * 2 - 1)).toFixed(1);
  healthEl.textContent = health + "%";

  const processedEl = document.querySelector(".stats .card:nth-child(3) strong");
  let processed = parseInt(processedEl.textContent);
  processed += Math.floor(Math.random() * 3);
  processedEl.textContent = processed;

  const officerEl = document.querySelector(".stats .card:nth-child(4) strong");
  let officers = 8 + (Math.random() > 0.9 ? -1 : 0);
  officerEl.textContent = officers;
}
setInterval(updateStats, 10000);

// =========================
// Camera Status Simulation
// =========================
function toggleCameraStatus() {
  const cameras = document.querySelectorAll(".camera .status");
  const randomCam = cameras[Math.floor(Math.random() * cameras.length)];

  if (randomCam.classList.contains("online")) {
    randomCam.textContent = "🔴 Offline";
    randomCam.classList.remove("online");
    randomCam.classList.add("offline");
  } else {
    randomCam.textContent = "🟢 Online";
    randomCam.classList.remove("offline");
    randomCam.classList.add("online");
  }
}
setInterval(toggleCameraStatus, 15000);

// =========================
// New Alert Simulation
// =========================
function addRandomAlert() {
  const alertTypes = [
    { type: "Littering", level: "medium" },
    { type: "Improper Disposal", level: "high" },
    { type: "Illegal Dumping", level: "high" },
    { type: "Overflowing Bin", level: "medium" }
  ];

  const cameras = ["CAM-001", "CAM-002", "CAM-003", "CAM-004"];
  const randomAlert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
  const randomCamera = cameras[Math.floor(Math.random() * cameras.length)];

  const alertSection = document.querySelector(".alerts");
  const newAlert = document.createElement("div");
  newAlert.classList.add("alert-item");

  newAlert.innerHTML = `
    <p><strong>${randomAlert.type}</strong> – ${randomCamera} – 
      <span class="badge ${randomAlert.level}">
        ${randomAlert.level.toUpperCase()}
      </span> 
      <span class="badge pending">pending</span>
    </p>
    <button onclick="issueFine('${randomCamera}')">Issue Fine</button>
  `;

  alertSection.appendChild(newAlert);

  let count = parseInt(document.getElementById("alertCount").textContent);
  document.getElementById("alertCount").textContent = count + 1;
}
setInterval(addRandomAlert, 20000);

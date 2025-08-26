const SERVER_URL = "http://localhost:3000/analyze";

async function startCamera() {
  const video = document.getElementById("camera");
  const status = document.getElementById("camStatus");

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    video.srcObject = stream;
    status.textContent = "🟢 Online";
    status.classList.add("online");

    setInterval(() => sendFrameToBackend(video), 5000);
  } catch (err) {
    console.error("Camera error:", err);
    status.textContent = "🔴 Offline";
    status.classList.add("offline");
  }
}

async function sendFrameToBackend(video) {
  const canvas = document.getElementById("frame");
  const ctx = canvas.getContext("2d");
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  const blob = await new Promise((res) => canvas.toBlob(res, "image/jpeg", 0.8));
  const form = new FormData();
  form.append("image", blob, "frame.jpg");

  try {
    const res = await fetch(SERVER_URL, { method: "POST", body: form });
    const data = await res.json();

    if (data.violation) {
      addAlert(`${data.type} detected (conf: ${data.confidence})`, "high", "pending");
    }
  } catch (err) {
    console.error("Backend error:", err);
  }
}

function addAlert(message, priority = "medium", status = "pending") {
  const alertsList = document.querySelector(".alerts");
  const count = document.getElementById("alertCount");

  const newAlert = document.createElement("div");
  newAlert.className = "alert-item";
  newAlert.innerHTML = `
    <span>${message} <span class="badge ${priority}">${priority}</span></span>
    <span class="badge ${status}">${status}</span>
  `;
  alertsList.prepend(newAlert);
  count.textContent = parseInt(count.textContent) + 1;
}

window.addEventListener("DOMContentLoaded", startCamera);

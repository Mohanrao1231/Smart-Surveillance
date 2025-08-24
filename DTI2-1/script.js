// Handle fines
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

    setTimeout(() => alertItem.remove(), 800);
  }
}

// Connect to backend YOLO alerts
const eventSource = new EventSource("http://localhost:5000/alerts");

eventSource.onmessage = function(event) {
  try {
    // Convert Python dict-like string to real object
    const data = eval("(" + event.data + ")"); 
    console.log("YOLO Alert:", data);

    const alertSection = document.querySelector(".alerts");
    const newAlert = document.createElement("div");
    newAlert.classList.add("alert-item");

    newAlert.innerHTML = `
      <p><strong>${data.alert}</strong> – ${data.camera} – 
        <span class="badge high">HIGH</span> 
        <span class="badge pending">pending</span>
      </p>
      <button onclick="issueFine('${data.camera}')">Issue Fine</button>
    `;

    alertSection.appendChild(newAlert);

    let count = parseInt(document.getElementById("alertCount").textContent);
    document.getElementById("alertCount").textContent = count + 1;
  } catch (err) {
    console.error("Alert parse error:", err, event.data);
  }
};

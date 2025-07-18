// Refresh image every 5 seconds to simulate live feed
const webcamImg = document.getElementById('live-webcam');
function refreshWebcam() {
  const baseUrl = 'https://www.skylinewebcams.com/webcam/italia/veneto/venezia/piazza-san-marco.jpg';
  // Add timestamp to avoid cache
  webcamImg.src = baseUrl + '?t=' + new Date().getTime();
}
refreshWebcam();
setInterval(refreshWebcam, 5000);

document.getElementById('detectButton').addEventListener('click', () => {
  const reportSection = document.getElementById('report-section');
  const now = new Date().toLocaleTimeString();
  document.getElementById('alert-time').textContent = now;
  document.getElementById('evidence-time').textContent = now;
  reportSection.classList.remove('hidden');
});

document.getElementById('generate-report').addEventListener('click', () => {
  const notes = document.getElementById('officer-notes').value;
  alert(`📨 Report generated and sent!\n\nNotes: ${notes || 'None'}`);
});

document.getElementById('issue-fine').addEventListener('click', () => {
  const type = document.getElementById('fine-type').value;
  const amount = document.getElementById('fine-amount').value;
  if (type && amount) {
    alert(`✅ Fine issued:\nType: ${type}\nAmount: ₹${amount}`);
  } else {
    alert('⚠️ Please select a violation type and enter fine amount.');
  }
});

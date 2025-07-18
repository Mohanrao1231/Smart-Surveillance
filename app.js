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

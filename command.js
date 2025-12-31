
async function sendCommand() {
  const input = document.getElementById('input').value;
  const output = document.getElementById('output');
  output.textContent = "Conjuring response... 👻";

  try {
    const res = await fetch('/api/command', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input })
    });

    const data = await res.json();
    output.textContent = data.output || "No response from the other side...";
  } catch (err) {
    output.textContent = "An error disturbed the summoning circle...";
  }
}

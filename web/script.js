function appendMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  document.getElementById("chatBox").appendChild(msg);
  document.getElementById("chatBox").scrollTop = 999999;
}

async function sendMessage(message) {
  appendMessage(message, "user");
  try {
    const res = await fetch("http://localhost:3000/rasa", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sender: "usuario123", message })
    });
    const replies = await res.json();
    replies.forEach(r => {
      if (r.text) {
        appendMessage(r.text, "bot");
        speakMessage(r.text);
      }
    });
  } catch (e) {
    appendMessage("No pude conectarme al bot.", "bot");
  }
  document.getElementById("messageInput").value = "";
}

function speakMessage(text) {
  if ('speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.rate = 0.9;
    speechSynthesis.speak(utterance);
  }
}

document.getElementById("chatForm").addEventListener("submit", e => {
  e.preventDefault();
  const input = document.getElementById("messageInput");
  if (input.value.trim()) sendMessage(input.value);
});
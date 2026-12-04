const form = document.getElementById("chat-form");
const input = document.getElementById("question-input");
const messages = document.getElementById("messages");
const sendBtn = document.getElementById("send-btn");

function appendMessage(text, sender, sources = []) {
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.textContent = text;

  if (sources.length > 0) {
    const srcDiv = document.createElement("div");
    srcDiv.className = "sources";
    srcDiv.textContent = `Sources matched: ${sources.length} chunk(s)`;
    div.appendChild(srcDiv);
  }

  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
  return div;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const question = input.value.trim();
  if (!question) return;

  appendMessage(question, "user");
  input.value = "";
  sendBtn.disabled = true;

  const loadingMsg = appendMessage("Searching & thinking...", "bot");

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const data = await res.json();

    loadingMsg.remove();
    if (data.error) {
      appendMessage(`Error: ${data.error}`, "bot");
    } else {
      appendMessage(data.answer, "bot", data.sources);
    }
  } catch (err) {
    loadingMsg.remove();
    appendMessage("Network error. Is the server running?", "bot");
  } finally {
    sendBtn.disabled = false;
    input.focus();
  }
});
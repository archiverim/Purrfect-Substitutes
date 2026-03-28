const questionInput = document.getElementById("question");
const answerEl = document.getElementById("answer");
const historyList = document.getElementById("history-list");
const clearButton = document.getElementById("clear-history");

window.askAI = async function () {
  const question = questionInput.value.trim();
  if (!question) {
    answerEl.textContent = "Nothing entered";
    return;
  }

  answerEl.textContent = "Thinking...";

  const response = await fetch("/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question })
  });

  const data = await response.json();
  if (!response.ok) {
    answerEl.textContent = data.error || "Unable to fetch answer.";
    return;
  }

  answerEl.textContent = data.answer;
  questionInput.value = "";
  await loadHistory();
};

async function loadHistory() {
  const response = await fetch("/history");
  if (!response.ok) {
    historyList.textContent = "";
    return;
  }

  const data = await response.json();
  if (!Array.isArray(data.history) || data.history.length === 0) {
    historyList.innerHTML = "<p>No history yet.</p>";
    return;
  }

  historyList.innerHTML = data.history
    .map(entry => {
      return `
        <div class="history-item">
          <div class="history-question">Q: ${escapeHtml(entry.question)}</div>
          <div class="history-answer">A: ${escapeHtml(entry.answer)}</div>
          <div class="history-timestamp">${new Date(entry.created_at).toLocaleString()}</div>
        </div>`;
    })
    .join("");
}

async function clearHistory() {
  const response = await fetch("/history/clear", { method: "POST" });
  if (response.ok) {
    historyList.innerHTML = "<p>No history yet.</p>";
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

clearButton?.addEventListener("click", clearHistory);
loadHistory();

// // const BACKEND_URL = "http://127.0.0.1:8000";

// // async function getCurrentTabUrl() {
// //   let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
// //   return tab.url;
// // }

// // async function safeJson(res) {
// //   const text = await res.text();
// //   try {
// //     return JSON.parse(text);
// //   } catch (e) {
// //     return { error: "Invalid JSON", raw: text };
// //   }
// // }

// // document.getElementById("indexBtn").addEventListener("click", async () => {
// //   const answerBox = document.getElementById("answer");
// //   answerBox.value = "Indexing video...";

// //   const url = await getCurrentTabUrl();
// //   console.log("Current URL:", url);

// //   if (!url.includes("youtube.com/watch")) {
// //     answerBox.value = "❌ Please open a YouTube video first.";
// //     return;
// //   }

// //   try {
// //     const res = await fetch(`${BACKEND_URL}/process_video`, {
// //       method: "POST",
// //       headers: { "Content-Type": "application/json" },
// //       body: JSON.stringify({ url })
// //     });

// //     const data = await safeJson(res);
// //     console.log("/process_video response:", data);

// //     if (!res.ok) {
// //       answerBox.value = "❌ Indexing failed: " + (data.detail || JSON.stringify(data));
// //       return;
// //     }

// //     answerBox.value = data.message || "✅ Indexed successfully!";
// //   } catch (err) {
// //     console.error("Index error:", err);
// //     answerBox.value = "❌ Error indexing video: " + err;
// //   }
// // });

// // document.getElementById("askBtn").addEventListener("click", async () => {
// //   const answerBox = document.getElementById("answer");
// //   const question = document.getElementById("question").value.trim();

// //   if (!question) {
// //     answerBox.value = "❌ Please enter a question.";
// //     return;
// //   }

// //   answerBox.value = "Thinking...";

// //   try {
// //     const res = await fetch(`${BACKEND_URL}/chat`, {
// //       method: "POST",
// //       headers: { "Content-Type": "application/json" },
// //       body: JSON.stringify({ question })
// //     });

// //     const data = await safeJson(res);
// //     console.log("/chat response:", data);

// //     if (!res.ok) {
// //       answerBox.value = "❌ Chat failed: " + (data.detail || JSON.stringify(data));
// //       return;
// //     }

// //     answerBox.value = data.answer || "❌ No answer field received";
// //   } catch (err) {
// //     console.error("Chat error:", err);
// //     answerBox.value = "❌ Error: " + err;
// //   }
// // });



// const BACKEND_URL = "http://127.0.0.1:8000";

// const answerBox = document.getElementById("answer");
// const statusDot = document.getElementById("statusDot");
// const statusText = document.getElementById("statusText");

// function setStatus(type, text) {
//   statusDot.className = "dot";
//   if (type === "ok") statusDot.classList.add("ok");
//   if (type === "err") statusDot.classList.add("err");
//   statusText.textContent = text;
// }

// async function getCurrentTabUrl() {
//   let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
//   return tab.url;
// }

// async function safeJson(res) {
//   const text = await res.text();
//   try {
//     return JSON.parse(text);
//   } catch {
//     return { raw: text };
//   }
// }

// document.getElementById("clearBtn").addEventListener("click", (e) => {
//   e.preventDefault();
//   answerBox.value = "";
//   setStatus("", "Cleared");
// });

// document.getElementById("indexBtn").addEventListener("click", async () => {
//   answerBox.value = "Indexing video...";
//   setStatus("", "Indexing...");

//   const url = await getCurrentTabUrl();

//   if (!url.includes("youtube.com/watch")) {
//     answerBox.value = "❌ Please open a YouTube video first.";
//     setStatus("err", "Not a video page");
//     return;
//   }

//   try {
//     const res = await fetch(`${BACKEND_URL}/process_video`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ url })
//     });

//     const data = await safeJson(res);

//     if (!res.ok) {
//       answerBox.value = "❌ Indexing failed:\n" + (data.detail || JSON.stringify(data));
//       setStatus("err", "Index failed");
//       return;
//     }

//     answerBox.value = data.message || "✅ Indexed successfully!";
//     setStatus("ok", "Indexed");
//   } catch (err) {
//     answerBox.value = "❌ Error indexing video:\n" + err;
//     setStatus("err", "Backend error");
//   }
// });

// document.getElementById("askBtn").addEventListener("click", async () => {
//   const question = document.getElementById("question").value.trim();

//   if (!question) {
//     answerBox.value = "❌ Please enter a question.";
//     setStatus("err", "No question");
//     return;
//   }

//   answerBox.value = "Thinking...";
//   setStatus("", "Generating...");

//   try {
//     const res = await fetch(`${BACKEND_URL}/chat`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ question })
//     });

//     const data = await safeJson(res);

//     if (!res.ok) {
//       answerBox.value = "❌ Chat failed:\n" + (data.detail || JSON.stringify(data));
//       setStatus("err", "Chat failed");
//       return;
//     }

//     answerBox.value = data.answer || "❌ No answer received";
//     setStatus("ok", "Done");
//   } catch (err) {
//     answerBox.value = "❌ Error:\n" + err;
//     setStatus("err", "Backend error");
//   }
// });


const BACKEND_URL = "http://127.0.0.1:8000";

const chatArea = document.getElementById("chatArea");
const statusDot = document.getElementById("statusDot");
const statusText = document.getElementById("statusText");
const questionInput = document.getElementById("question");
const videoHint = document.getElementById("videoHint");

let isIndexed = false;
let currentVideoUrl = "";

function setStatus(type, text) {
  statusDot.className = "dot";
  if (type === "ok") statusDot.classList.add("ok");
  if (type === "err") statusDot.classList.add("err");
  statusText.textContent = text;
}

function addMessage(role, text) {
  const div = document.createElement("div");
  div.className = `msg ${role}`;
  div.textContent = text;
  chatArea.appendChild(div);
  chatArea.scrollTop = chatArea.scrollHeight;
}

async function getCurrentTabUrl() {
  let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab.url || "";
}

async function safeJson(res) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return { raw: text };
  }
}

async function autoIndexVideo() {
  setStatus("", "Detecting video...");

  const url = await getCurrentTabUrl();
  currentVideoUrl = url;

  if (!url.includes("youtube.com/watch")) {
    videoHint.textContent = "Open a YouTube video to start";
    setStatus("err", "Not a YouTube video");
    addMessage("bot", "❌ Please open a YouTube video first.");
    return;
  }

  videoHint.textContent = "Video detected ✅";
  setStatus("", "Indexing transcript...");

  try {
    const res = await fetch(`${BACKEND_URL}/process_video`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url })
    });

    const data = await safeJson(res);

    if (!res.ok) {
      setStatus("err", "Index failed");
      addMessage("bot", "❌ Indexing failed:\n" + (data.detail || JSON.stringify(data)));
      return;
    }

    isIndexed = true;
    setStatus("ok", "Indexed ✅");
    addMessage("bot", "✅ Video indexed. Ask me anything about this video!");
  } catch (err) {
    setStatus("err", "Backend error");
    addMessage("bot", "❌ Backend connection failed.\nIs your server running?");
  }
}

async function sendQuestion() {
  const q = questionInput.value.trim();
  if (!q) return;

  if (!isIndexed) {
    addMessage("bot", "⚠️ Video not indexed yet. Please wait a second...");
    return;
  }

  addMessage("user", q);
  questionInput.value = "";

  setStatus("", "Thinking...");

  try {
    const res = await fetch(`${BACKEND_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: q })
    });

    const data = await safeJson(res);

    if (!res.ok) {
      setStatus("err", "Chat failed");
      addMessage("bot", "❌ Chat failed:\n" + (data.detail || JSON.stringify(data)));
      return;
    }

    addMessage("bot", data.answer || "❌ No answer received");
    setStatus("ok", "Done ✅");
  } catch (err) {
    setStatus("err", "Backend error");
    addMessage("bot", "❌ Backend error while generating response.");
  }
}

// Button click
document.getElementById("sendBtn").addEventListener("click", sendQuestion);

// Enter key press
questionInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendQuestion();
});

// Clear chat
document.getElementById("clearBtn").addEventListener("click", (e) => {
  e.preventDefault();
  chatArea.innerHTML = "";
  addMessage("bot", "Cleared ✅");
});

// Auto-index when popup opens
autoIndexVideo();

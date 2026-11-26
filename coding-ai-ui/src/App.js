
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import "./App.css";

const API_URL =
  "https://finetune-codingapplication-using-ollama.onrender.com/ask";

const STARTERS = [
  {
    icon: "{}",
    title: "Understand a concept",
    detail: "Learn Python dictionaries",
    prompt: "Explain Python dictionaries with a simple example.",
  },
  {
    icon: ">_",
    title: "Practice Python",
    detail: "Try a word frequency exercise",
    prompt: "Give me a beginner Python exercise on word frequency.",
  },
  {
    icon: "↳",
    title: "Review my code",
    detail: "Paste a snippet for feedback",
    prompt: "Review my Python code and explain what I can improve:\n\n",
  },
];

export default function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const [failure, setFailure] = useState(null);

  const messageList = useRef(null);
  const input = useRef(null);
  const nextId = useRef(0);
  const requestInProgress = useRef(false);

  useEffect(() => {
    const list = messageList.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [chat, loading]);

  function addMessage(sender, text) {
    const id = ++nextId.current;
    setChat((previous) => [...previous, { id, sender, text }]);
  }

  async function sendMessage(prompt, retry = false) {
    if (!prompt || requestInProgress.current) return;

    requestInProgress.current = true;
    setLoading(true);
    setFailure(null);

    if (!retry) {
      addMessage("user", prompt);
      setMessage("");
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        setFailure({
          prompt,
          text: `The backend returned HTTP ${response.status}. Please try again later.`,
        });
        return;
      }

      const data = await response.json();

      if (typeof data?.response !== "string" || !data.response.trim()) {
        setFailure({
          prompt,
          text: "The backend returned no answer. Try again.",
        });
        return;
      }

      addMessage("ai", data.response);
    } catch {
      setFailure({
        prompt,
        text: "Could not connect to the deployed backend. Please check your internet connection and try again.",
      });
    } finally {
      requestInProgress.current = false;
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    void sendMessage(message.trim());
  }

  function handleInputKeyDown(event) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  function startNewChat() {
    setChat([]);
    setMessage("");
    setFailure(null);
    input.current?.focus();
  }

  return (
    <div className="mentor-app">
      <header className="mentor-header">
        <div className="mentor-brand">
          <span className="mentor-logo" aria-hidden="true">&gt;_</span>
          <h1>
            Madhu <span>AI Coding Mentor</span>
          </h1>
        </div>

        <button
          className="mentor-new"
          type="button"
          onClick={startNewChat}
          disabled={loading || (!chat.length && !message)}
        >
          <span aria-hidden="true">+</span> New chat
        </button>
      </header>

      <main className="mentor-panel">
        <section
          className="mentor-history"
          ref={messageList}
          role="log"
          aria-label="Conversation"
          tabIndex={0}
        >
          {chat.length === 0 && (
            <div className="mentor-welcome">
              <h2>What are you coding today?</h2>
              <p>
                Ask a question, paste your code, or try a starter prompt.
              </p>

              <div className="mentor-starters">
                {STARTERS.map(({ icon, title, detail, prompt }) => (
                  <button
                    className="mentor-starter"
                    key={title}
                    type="button"
                    onClick={() => {
                      setMessage(prompt);
                      input.current?.focus();
                    }}
                  >
                    <span
                      className="mentor-starter-icon"
                      aria-hidden="true"
                    >
                      {icon}
                    </span>
                    <strong>{title}</strong>
                    <span>{detail}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {chat.map(({ id, sender, text }) => (
            <article
              key={id}
              className={`mentor-turn mentor-turn--${sender}`}
            >
              <span className="mentor-speaker">
                {sender === "user" ? "You" : "Madhu AI"}
              </span>
              <div className="mentor-bubble">
                {sender === "ai" ? (
                  <ReactMarkdown>{text}</ReactMarkdown>
                ) : (
                  text
                )}
              </div>
            </article>
          ))}

          {loading && (
            <p className="mentor-status" role="status">
              <span className="mentor-spinner" aria-hidden="true" />
              Madhu AI is replying…
            </p>
          )}
        </section>

        <form className="mentor-composer" onSubmit={handleSubmit}>
          {failure && (
            <div className="mentor-error">
              <p role="alert">{failure.text}</p>
              <button
                type="button"
                onClick={() => void sendMessage(failure.prompt, true)}
              >
                Retry
              </button>
            </div>
          )}

          <label htmlFor="coding-question">Your question</label>

          <div className="mentor-input-row">
            <textarea
              ref={input}
              id="coding-question"
              rows={2}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Ask a question or paste your code…"
            />

            <button type="submit" disabled={loading || !message.trim()}>
              {loading ? "Sending…" : "Send ↑"}
            </button>
          </div>

          <p className="mentor-shortcut">
            Enter to send · Shift + Enter for a new line
          </p>
        </form>
      </main>
    </div>
  );
}

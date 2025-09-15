import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Chatbot.css";

const ChatbotPage = () => {
  const [messages, setMessages] = useState([
    { text: "Hi! I'm Tasker.AI — how can I help?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { text: input, sender: "user" };
    setMessages([...messages, userMsg]);
    setInput("");

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: "Hi there! How can I help you today?", sender: "bot" }
      ]);
    }, 600);
  };

  return (
    <div className="chatbot-bg">
      <div className="chatbot-container">
        <Link to="/" className="back-btn">← Back</Link>
        <div className="chat-window">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`chat-bubble ${msg.sender === "bot" ? "bot" : "user"}`}
            >
              {msg.sender === "bot" ? "🤖" : "🧑"} {msg.text}
            </div>
          ))}
        </div>
        <div className="chat-input">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default ChatbotPage;

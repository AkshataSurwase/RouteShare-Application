import React, { useState, useRef, useEffect } from "react";
import "./ChatBot.css";

function ChatBot() {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Welcome to RouteShare AI Assistant.\nHow can I help you?"
    }
  ]);

  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendSuggestion = (text) => {
    setInput(text);
  };

  const getBotReply = (message) => {
    const text = message.toLowerCase();

    if (text.includes("find ride")) {
      return "🚗 Go to 'Avail Pool / Lift' to search available rides.";
    }

    if (text.includes("book")) {
      return "📖 Select a ride and click 'Book a Seat'.";
    }

    if (text.includes("offer")) {
      return "🚘 Go to 'Offer Pool / Lift' and fill the ride details.";
    }

    if (text.includes("route")) {
      return "📍 Enter your Start Point and Destination to find matching rides.";
    }

    if (text.includes("faq")) {
      return "❓ You can search rides, offer rides and book available seats.";
    }

    return "😊 Sorry, I can only answer basic RouteShare questions.";
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userText = input;

    setMessages((prev) => [
      ...prev,
      {
        sender: "user",
        text: userText,
      },
    ]);

    const reply = getBotReply(userText);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: reply,
        },
      ]);
    }, 500);

    setInput("");
  };

  return (
    <div className="chat-app">
      <div className="chat-main">
        <div className="chat-header">
          🤖 RouteShare AI Assistant
        </div>

        <div className="chat-body">

          {messages.length === 1 && (
            <div className="suggestions">
              <h2>How can I help you?</h2>

              <button onClick={() => sendSuggestion("Find Ride")}>
                🚗 Find Ride
              </button>

              <button onClick={() => sendSuggestion("Book Ride")}>
                📖 Book Ride
              </button>

              <button onClick={() => sendSuggestion("Offer Ride")}>
                🚘 Offer Ride
              </button>

              <button onClick={() => sendSuggestion("FAQ")}>
                ❓ FAQ
              </button>
            </div>
          )}

          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>
              <div className="avatar">
                {msg.sender === "user" ? "👤" : "🤖"}
              </div>

              <div className="bubble">
                {msg.text}
              </div>
            </div>
          ))}

          <div ref={bottomRef}></div>
        </div>

        <div className="chat-input">
          <input
            value={input}
            placeholder="Type your question..."
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />

          <button onClick={sendMessage}>
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatBot;
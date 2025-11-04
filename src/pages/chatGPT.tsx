import React, { useState } from "react";
import axios from "axios";

export default function ChatGPT() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages([...messages, userMessage]);

    try {
      const res = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
          model: "gpt-3.5-turbo",
          messages: [...messages, userMessage],
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.REACT_APP_OPENAI_API_KEY}`,
          },
        }
      );

      const reply = res.data.choices[0].message;
      setMessages((prev) => [...prev, reply]);
      setInput("");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">Simple ChatGPT</h2>
      <div className="border p-4 rounded h-80 overflow-y-auto bg-gray-50 mb-3">
        {messages.map((msg, i) => (
          <p key={i} className={msg.role === "user" ? "text-blue-600" : "text-green-600"}>
            <strong>{msg.role}:</strong> {msg.content}
          </p>
        ))}
      </div>
      <div className="flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} className="flex-1 border p-2 rounded" placeholder="Type your message..." />
        <button onClick={handleSend} className="bg-blue-500 text-white px-4 rounded">Send</button>
      </div>
    </div>
  );
}

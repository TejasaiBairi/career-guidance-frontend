import React, { useEffect, useState, useRef } from "react";
import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

function Chat() {

  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const clientRef = useRef(null);

  useEffect(() => {

    const client = new Client({
      webSocketFactory: () => new SockJS("http://localhost:8085/chat"),
      reconnectDelay: 5000,

      onConnect: () => {
        console.log("Connected to WebSocket");

        client.subscribe("/topic/messages", (msg) => {
          setMessages(prev => [...prev, msg.body]);
        });
      }
    });

    client.activate();
    clientRef.current = client;

    return () => {
      if (client) client.deactivate();
    };

  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;

    clientRef.current.publish({
      destination: "/app/send",
      body: input
    });

    setInput("");
  };

  return (
    <div style={styles.container}>
      <h2>💬 Real-Time Chat</h2>

      <div style={styles.chatBox}>
        {messages.map((m, i) => (
          <div key={i} style={styles.message}>{m}</div>
        ))}
      </div>

      <div style={styles.inputBox}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type message..."
          style={styles.input}
        />

        <button onClick={sendMessage} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    color: "#fff",
    padding: "20px"
  },

  chatBox: {
    height: "300px",
    overflowY: "auto",
    background: "rgba(255,255,255,0.2)",
    padding: "10px",
    borderRadius: "10px"
  },

  message: {
    padding: "8px",
    margin: "5px",
    background: "#ff7eb3",
    borderRadius: "8px",
    color: "#fff"
  },

  inputBox: {
    display: "flex",
    marginTop: "10px"
  },

  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "none"
  },

  button: {
    marginLeft: "10px",
    padding: "10px",
    background: "#ff7eb3",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default Chat;
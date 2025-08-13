import React, { useState, useEffect, useRef } from "react";
import Header from "./components/Header";
import Messages from "./components/Messages";
import InputArea from "./components/InputArea";

const API_BASE_URL = "http://localhost:8000";

const App = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [documentStatus, setDocumentStatus] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    checkConnection();
    fetchDocumentStatus();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const checkConnection = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/health`);
      setIsConnected(res.ok);
    } catch {
      setIsConnected(false);
    }
  };

  const fetchDocumentStatus = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/document-status`);
      if (res.ok) {
        setDocumentStatus(await res.json());
      }
    } catch (err) {
      console.error("Error fetching document status:", err);
    }
  };

  const reloadDocument = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/reload-document`, { method: "POST" });
      if (res.ok) {
        await fetchDocumentStatus();
        addMessage("system", "Document reloaded successfully!");
      }
    } catch {
      addMessage("system", "Failed to reload document. Please check the server.");
    }
    setIsLoading(false);
  };

  const addMessage = (role, content, confidence = null) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), role, content, confidence, timestamp: new Date().toLocaleTimeString() },
    ]);
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMsg = inputMessage.trim();
    setInputMessage("");
    addMessage("user", userMsg);
    setIsLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: userMsg }),
      });

      const data = await res.json();
      if (res.ok) {
        addMessage("assistant", data.answer, data.confidence);
      } else {
        addMessage("assistant", `Error: ${data.detail || "Something went wrong"}`);
      }
    } catch {
      addMessage("assistant", "Sorry, I couldn't process your request.");
    }
    setIsLoading(false);
  };

  return (
    <div style={styles.app}>
      <Header
        isConnected={isConnected}
        documentStatus={documentStatus}
        reloadDocument={reloadDocument}
        isLoading={isLoading}
      />

      <Messages
        messages={messages}
        isLoading={isLoading}
        documentStatus={documentStatus}
        messagesEndRef={messagesEndRef}
      />

      <InputArea
        inputMessage={inputMessage}
        setInputMessage={setInputMessage}
        sendMessage={sendMessage}
        isLoading={isLoading}
        documentLoaded={documentStatus?.loaded}
      />
    </div>
  );
};

const styles = {
  app: {
    display: "flex",
    flexDirection: "column",
    height: "100vh",
    fontFamily: "'Segoe UI', Arial, sans-serif",
    backgroundColor: "#f5f7fa",
  },
};

export default App;

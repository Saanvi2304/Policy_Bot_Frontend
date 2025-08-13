import React from "react";

const Messages = ({ messages, isLoading, documentStatus, messagesEndRef }) => {
  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div style={styles.container}>
      {messages.length === 0 ? (
        null
      ) : (
        <div style={styles.list}>
          {messages.map((msg) => (
            <div
              key={msg.id}
              style={{
                ...styles.message,
                ...(msg.role === "user"
                  ? styles.user
                  : msg.role === "system"
                  ? styles.system
                  : styles.assistant),
              }}
            >
              <div style={{ whiteSpace: 'pre-wrap' }}>
                {msg.content.split(/(\*\*.*?\*\*)/).map((part, index) => {
                  if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={index}>{part.slice(2, -2)}</strong>;
                  }
                  return part;
                })}
              </div>
              <div style={styles.footer}>
                <span>{msg.timestamp || getCurrentTime()}</span>
              </div>
            </div>
          ))}
          {isLoading && (
            <div style={styles.thinking}>Thinking...</div>
          )}
          <div ref={messagesEndRef} />
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    flex: 1,
    overflowY: "auto",
    padding: "20px 16px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  list: {
    width: "100%",
    maxWidth: 900,
    display: "flex",
    flexDirection: "column",
    gap: 15,
  },
  message: {
    padding: "12px 16px",
    borderRadius: 18,
    maxWidth: "70%",
    fontSize: 14,
    lineHeight: 1.4,
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  },
  user: {
    backgroundColor: "#007bff",
    color: "#fff",
    alignSelf: "flex-end",
  },
  assistant: {
    backgroundColor: "#fff",
    color: "#333",
    border: "1px solid #ddd",
    alignSelf: "flex-start",
  },
  system: {
    backgroundColor: "#fff3cd",
    border: "1px solid #ffeaa7",
    color: "#856404",
    alignSelf: "center",
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 5,
    fontSize: 11,
    opacity: 0.7,
  },
  welcome: {
    backgroundColor: "#f8f9fa",
    padding: 20,
    borderRadius: 10,
    fontSize: 14,
    color: "#666",
  },
  thinking: {
    fontStyle: "italic",
    color: "#666",
    fontSize: 13,
  },
};

export default Messages;

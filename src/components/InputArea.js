import React from "react";

const InputArea = ({ inputMessage, setInputMessage, sendMessage, isLoading, documentLoaded }) => {
  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        <textarea
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Ask a question..."
          style={styles.textarea}
          rows="1"
          disabled={isLoading || !documentLoaded}
        />
        <button
          onClick={sendMessage}
          disabled={!inputMessage.trim() || isLoading || !documentLoaded}
          style={{
            ...styles.button,
            backgroundColor:
              !inputMessage.trim() || isLoading || !documentLoaded ? "#ccc" : "#007bff",
          }}
        >
          Send
        </button>
      </div>
      {!documentLoaded && (
        <div style={styles.error}>⚠ Document not loaded. Please check your server.</div>
      )}
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: "#fff",
    borderTop: "1px solid #ddd",
    padding: "12px 16px",
  },
  inner: {
    display: "flex",
    gap: 10,
    maxWidth: 900,
    margin: "0 auto",
  },
  textarea: {
    flex: 1,
    padding: "10px 14px",
    border: "1px solid #ddd",
    borderRadius: 20,
    resize: "none",
    fontSize: 14,
  },
  button: {
    color: "#fff",
    border: "none",
    borderRadius: 20,
    padding: "0 18px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: 14,
  },
  error: {
    marginTop: 8,
    fontSize: 12,
    color: "#dc3545",
  },
};

export default InputArea;

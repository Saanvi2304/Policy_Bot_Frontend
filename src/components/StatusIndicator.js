import React from "react";

const StatusIndicator = ({ label, active }) => {
  return (
    <div style={styles.container}>
      <span
        style={{
          ...styles.dot,
          backgroundColor: active ? "#28a745" : "#dc3545",
        }}
      />
      <span>{label}</span>
    </div>
  );
};

const styles = {
  container: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    fontSize: 13,
    color: "#555",
  },
  dot: {
    display: "inline-block",
    width: 8,
    height: 8,
    borderRadius: "50%",
  },
};

export default StatusIndicator;

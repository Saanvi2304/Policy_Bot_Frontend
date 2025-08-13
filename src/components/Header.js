import React from "react";
import StatusIndicator from "./StatusIndicator";
import Logo from "../assets/Hitachi.png"
const Header = ({ isConnected, documentStatus, reloadDocument, isLoading }) => {
  return (
    <header style={styles.header}>
      <div style={styles.inner}>
        <img
  src={Logo}
  alt="Policy Assistant"
  style={styles.banner}
/>


        <div style={styles.statusRow}>
          <StatusIndicator label="Server" active={isConnected} />

          {documentStatus && (
            <div style={styles.docStatus}>
              <StatusIndicator
                label={
                  documentStatus.loaded
                    ? `${documentStatus.chunks} chunks loaded`
                    : "Document not loaded"
                }
                active={documentStatus.loaded}
              />
              <button
                onClick={reloadDocument}
                disabled={isLoading}
                style={styles.reloadBtn}
                title="Reload document"
              >
                ⟳
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: "#ffffff",
    padding: "14px 20px",
    borderBottom: "1px solid #ddd",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  },
  inner: {
    maxWidth: 900,
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  banner: {
    height: 50,
    objectFit: "contain",
  },
  statusRow: {
    display: "flex",
    alignItems: "center",
    gap: 15,
  },
  docStatus: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  reloadBtn: {
    backgroundColor: "#f8f9fa",
    border: "1px solid #ccc",
    borderRadius: 4,
    padding: "4px 8px",
    cursor: "pointer",
  },
};

export default Header;

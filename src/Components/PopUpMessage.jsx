import React from "react";

function PopupMessage({
  isOpen,
  onClose,
  message = "Change Request Completed.",
}) {
  return isOpen ? (
    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        backgroundColor: "white",
        padding: "20px",
        border: "1px solid black",
        zIndex: 1000,
      }}
    >
      <h2>{message}</h2>
      <button onClick={onClose}>Close</button>
    </div>
  ) : null;
}

export default PopupMessage;

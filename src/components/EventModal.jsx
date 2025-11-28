import React from "react";

export default function EventModal({ event, closeModal }) {
  if (!event) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          width: "300px",
          borderRadius: "10px"
        }}
      >
        <h2>{event.title}</h2>
        <p>{event.description}</p>

        <button
          onClick={closeModal}
          style={{ marginTop: "10px", padding: "8px 20px" }}
        >
          Close
        </button>
      </div>
    </div>
  );
}

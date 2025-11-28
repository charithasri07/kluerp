import React from "react";

export default function EventCard({ event, openModal }) {
  return (
    <div
      onClick={openModal}
      style={{
        border: "1px solid black",
        padding: "10px",
        margin: "10px",
        cursor: "pointer",
        width: "200px"
      }}
    >
      <h3>{event.title}</h3>
      <p>{event.date}</p>
    </div>
  );
}

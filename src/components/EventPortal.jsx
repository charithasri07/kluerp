import React, { useState } from "react";
import EventCard from "./EventCard";
import EventModal from "./EventModal";

export default function EventPortal() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    {
      title: "Tech Fest",
      date: "12 Dec 2025",
      description: "Annual technical festival of the campus."
    },
    {
      title: "Coding Workshop",
      date: "18 Dec 2025",
      description: "Hands-on coding and debugging workshop."
    }
  ];

  return (
    <div>
      <h1>Upcoming Events</h1>

      {events.map((event, index) => (
        <EventCard
          key={index}
          event={event}
          openModal={() => setSelectedEvent(event)}
        />
      ))}

      <EventModal
        event={selectedEvent}
        closeModal={() => setSelectedEvent(null)}
      />
    </div>
  );
}

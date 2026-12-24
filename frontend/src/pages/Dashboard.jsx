import { useEffect, useState } from "react";
import { getEvents } from "../services/event.service";
import { getRegistrations } from "../services/registration.service";

function Dashboard() {
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    Promise.all([getEvents(), getRegistrations()])
      .then(([eventData, registrationData]) => {
        setEvents(eventData);
        setRegistrations(registrationData);
      })
      .catch(() => {});
  }, []);

  return (
    <div>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Event Dashboard</h1>
        </div>
      </div>
      <div className="stats-grid">
        <article className="card stat-card">
          <span className="stat-label">Total Events</span>
          <strong>{events.length}</strong>
        </article>
        <article className="card stat-card">
          <span className="stat-label">Total Registrations</span>
          <strong>{registrations.length}</strong>
        </article>
      </div>
      <section className="card recent-section">
        <h2>Upcoming Events</h2>
        {events.length === 0 ? (
          <p className="empty-copy">No events have been added yet.</p>
        ) : (
          <div className="upcoming-list">
            {events.slice(0, 5).map((event) => (
              <div className="upcoming-row" key={event._id}>
                <div>
                  <strong>{event.title}</strong>
                  <span>{event.venue}</span>
                </div>
                <span className="category">{event.category}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;

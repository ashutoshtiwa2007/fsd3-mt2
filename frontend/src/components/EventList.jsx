import { deleteEvent } from "../services/event.service";

function EventList({ events, onEventDeleted }) {
  const handleDelete = async (eventId) => {
    if (!window.confirm("Delete this event and its registrations?")) return;
    await deleteEvent(eventId);
    onEventDeleted();
  };

  if (events.length === 0) {
    return <div className="card empty-state">No events found.</div>;
  }

  return (
    <div className="event-grid">
      {events.map((event) => (
        <article className="card event-card" key={event._id}>
          <div className="event-card-head">
            <span className="category">{event.category}</span>
            <button className="delete-button" type="button" onClick={() => handleDelete(event._id)}>
              Delete
            </button>
          </div>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <div className="event-details">
            <span>{event.venue}</span>
            <span>{new Date(event.eventDate).toLocaleString()}</span>
            <span>{event.maxParticipants} seats</span>
          </div>
        </article>
      ))}
    </div>
  );
}

export default EventList;

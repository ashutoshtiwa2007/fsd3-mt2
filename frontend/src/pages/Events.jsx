import { useEffect, useState } from "react";
import EventForm from "../components/EventForm";
import EventList from "../components/EventList";
import { getEvents } from "../services/event.service";

function Events() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");

  const loadEvents = (title = "") => {
    getEvents(title).then(setEvents).catch(() => setEvents([]));
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearch(value);
    loadEvents(value);
  };

  return (
    <div>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Event Management</p>
          <h1>Manage Events</h1>
        </div>
        <input
          className="search-input"
          type="search"
          value={search}
          onChange={handleSearch}
          placeholder="Search by title"
        />
      </div>
      <EventForm onEventAdded={() => loadEvents(search)} />
      <EventList events={events} onEventDeleted={() => loadEvents(search)} />
    </div>
  );
}

export default Events;

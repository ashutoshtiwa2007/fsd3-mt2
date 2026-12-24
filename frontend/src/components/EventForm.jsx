import { useState } from "react";
import { createEvent } from "../services/event.service";

function EventForm({ onEventAdded }) {
  const initialForm = {
    title: "",
    description: "",
    category: "Workshop",
    venue: "",
    eventDate: "",
    maxParticipants: ""
  };
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    try {
      await createEvent({
        ...form,
        maxParticipants: Number(form.maxParticipants)
      });
      setForm(initialForm);
      setMessage("Event added successfully.");
      onEventAdded();
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <h2>Add New Event</h2>
      <div className="form-grid">
        <label>
          Event title
          <input name="title" value={form.title} onChange={handleChange} required />
        </label>
        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange}>
            <option>Workshop</option>
            <option>Seminar</option>
            <option>Hackathon</option>
            <option>Competition</option>
          </select>
        </label>
        <label className="full-width">
          Description
          <textarea name="description" value={form.description} onChange={handleChange} required />
        </label>
        <label>
          Venue
          <input name="venue" value={form.venue} onChange={handleChange} required />
        </label>
        <label>
          Event date
          <input type="datetime-local" name="eventDate" value={form.eventDate} onChange={handleChange} required />
        </label>
        <label>
          Maximum participants
          <input type="number" min="1" name="maxParticipants" value={form.maxParticipants} onChange={handleChange} required />
        </label>
      </div>
      {message && <p className="message">{message}</p>}
      <button className="primary-button" type="submit">Add Event</button>
    </form>
  );
}

export default EventForm;

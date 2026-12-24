import { useEffect, useState } from "react";
import { getEvents } from "../services/event.service";
import { createRegistration } from "../services/registration.service";

function RegistrationForm() {
  const initialForm = {
    studentName: "",
    rollNumber: "",
    email: "",
    department: "",
    eventId: ""
  };
  const [form, setForm] = useState(initialForm);
  const [events, setEvents] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    getEvents().then(setEvents).catch((error) => setMessage(error.message));
  }, []);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");
    try {
      await createRegistration(form);
      setForm(initialForm);
      setMessage("Student registered successfully.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <form className="card form-card wide-form" onSubmit={handleSubmit}>
      <h1>Student Registration</h1>
      <p className="page-description">Choose an available campus event and submit student details.</p>
      <div className="form-grid">
        <label>
          Student name
          <input name="studentName" value={form.studentName} onChange={handleChange} required />
        </label>
        <label>
          Roll number
          <input name="rollNumber" value={form.rollNumber} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Department
          <input name="department" value={form.department} onChange={handleChange} required />
        </label>
        <label className="full-width">
          Select event
          <select name="eventId" value={form.eventId} onChange={handleChange} required>
            <option value="">Choose an event</option>
            {events.map((event) => (
              <option key={event._id} value={event._id}>{event.title}</option>
            ))}
          </select>
        </label>
      </div>
      {message && <p className="message">{message}</p>}
      <button className="primary-button" type="submit">Register Student</button>
    </form>
  );
}

export default RegistrationForm;

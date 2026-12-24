const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getEvents = async (search = "") => {
  const url = search
    ? `${API_URL}/events?search=${encodeURIComponent(search)}`
    : `${API_URL}/events`;
  const response = await fetch(url);
  if (!response.ok) throw new Error("Unable to load events");
  return response.json();
};

export const createEvent = async (event) => {
  const response = await fetch(`${API_URL}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(event)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Unable to add event");
  return data;
};

export const deleteEvent = async (eventId) => {
  const response = await fetch(`${API_URL}/events/${eventId}`, {
    method: "DELETE"
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Unable to delete event");
  return data;
};

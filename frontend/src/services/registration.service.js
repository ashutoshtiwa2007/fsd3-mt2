const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const getRegistrations = async () => {
  const response = await fetch(`${API_URL}/registrations`);
  if (!response.ok) throw new Error("Unable to load registrations");
  return response.json();
};

export const createRegistration = async (registration) => {
  const response = await fetch(`${API_URL}/registrations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(registration)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Unable to register student");
  return data;
};

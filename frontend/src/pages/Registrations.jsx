import { useEffect, useState } from "react";
import { getRegistrations } from "../services/registration.service";

function Registrations() {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    getRegistrations().then(setRegistrations).catch(() => setRegistrations([]));
  }, []);

  return (
    <div>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Student Records</p>
          <h1>Registered Students</h1>
        </div>
      </div>
      <div className="card table-card">
        {registrations.length === 0 ? (
          <p className="empty-copy">No registrations have been submitted.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Student</th>
                <th>Roll Number</th>
                <th>Email</th>
                <th>Department</th>
                <th>Event</th>
              </tr>
            </thead>
            <tbody>
              {registrations.map((registration) => (
                <tr key={registration._id}>
                  <td>{registration.studentName}</td>
                  <td>{registration.rollNumber}</td>
                  <td>{registration.email}</td>
                  <td>{registration.department}</td>
                  <td>
                    <strong>{registration.eventId?.title || "Deleted event"}</strong>
                    {registration.eventId?.venue && (
                      <span className="table-subtext">{registration.eventId.venue}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Registrations;

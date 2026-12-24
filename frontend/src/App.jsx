import { useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Events from "./pages/Events";
import Registrations from "./pages/Registrations";
import RegistrationForm from "./components/RegistrationForm";

function App() {
  const [activePage, setActivePage] = useState("dashboard");

  const pages = {
    dashboard: <Dashboard />,
    events: <Events />,
    register: <RegistrationForm />,
    registrations: <Registrations />
  };

  return (
    <div className="app-shell">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">
        {pages[activePage]}
      </main>
      <footer className="footer">
        <span>{import.meta.env.VITE_STUDENT_NAME || "Student Name"}</span>
        <span>{import.meta.env.VITE_ROLL_NUMBER || "Roll Number"}</span>
      </footer>
    </div>
  );
}

export default App;

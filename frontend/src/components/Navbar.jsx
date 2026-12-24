function Navbar({ activePage, setActivePage }) {
  const links = [
    ["dashboard", "Dashboard"],
    ["events", "Manage Events"],
    ["register", "Student Registration"],
    ["registrations", "View Registrations"]
  ];

  return (
    <header className="navbar">
      <div className="brand">
        <span className="brand-mark">CE</span>
        <div>
          <strong>Campus Events</strong>
          <small>Registration System</small>
        </div>
      </div>
      <nav>
        {links.map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={activePage === key ? "nav-link active" : "nav-link"}
            onClick={() => setActivePage(key)}
          >
            {label}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;

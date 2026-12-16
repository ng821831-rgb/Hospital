export default function Navbar({ totalPatients }) {
  return (
    <header className="navbar">
      <div className="nav-container">
        <div className="nav-brand">
          <div className="brand-icon">+</div>
          <div>
            <h1>MediCare HIS</h1>
            <span>Hospital Information System • Module 1</span>
          </div>
        </div>

        <div className="nav-stats">
          <span className="stat-pill">
            Total Registered: <strong>{totalPatients}</strong>
          </span>
        </div>
      </div>
    </header>
  );
}
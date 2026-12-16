import { useState } from "react";

export default function PatientDirectory({
  patients,
  loading,
  onSearchById,
  onReset,
  onViewPatient,
}) {
  const [searchId, setSearchId] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearchById(searchId);
  };

  const handleClear = () => {
    setSearchId("");
    onReset();
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2>Patient Directory</h2>
        <p>Search registered records strictly by Patient ID</p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="number"
          placeholder="Enter Patient ID (e.g., 1)"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Search ID
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleClear}>
          Show All
        </button>
      </form>

      {/* Data Table */}
      <div className="table-wrapper">
        {loading ? (
          <div className="empty-state">Loading patient records...</div>
        ) : patients.length === 0 ? (
          <div className="empty-state">No patient records found.</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Patient ID</th>
                <th>Full Name</th>
                <th>Mobile</th>
                <th>Type</th>
                <th>Reg. Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((p) => (
                <tr key={p.patientId}>
                  <td>
                    <span className="id-chip">#{p.patientId}</span>
                  </td>
                  <td className="fw-600">{p.name}</td>
                  <td>{p.mobile}</td>
                  <td>
                    <span
                      className={`badge ${
                        p.registrationType === "NEW" ? "badge-new" : "badge-followup"
                      }`}
                    >
                      {p.registrationType === "NEW" ? "New" : "Follow-up"}
                    </span>
                  </td>
                  <td className="text-muted">{p.registrationDate}</td>
                  <td>
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => onViewPatient(p.patientId)}
                    >
                      View / Edit
                    </button>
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
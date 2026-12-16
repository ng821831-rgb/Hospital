import { useState } from "react";
import { patientApi } from "../api/patientApi";

export default function PatientModal({ patient, onClose, onUpdated }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...patient });
  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setModalError("");
    setSaving(true);

    try {
      const updated = await patientApi.update(patient.patientId, formData);
      setIsEditing(false);
      onUpdated(updated, `Patient ID #${updated.patientId} updated successfully!`);
    } catch (err) {
      setModalError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>{isEditing ? "Update Patient Information" : "Patient Profile Details"}</h3>
            <span className="modal-sub">
              Patient ID: <strong>#{patient.patientId}</strong> • Registered:{" "}
              {patient.registrationDate}
            </span>
          </div>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        {modalError && <div className="alert alert-error">{modalError}</div>}

        {!isEditing ? (
          <>
            <div className="detail-grid">
              <div className="detail-item">
                <span>Full Name</span>
                <strong>{patient.name}</strong>
              </div>
              <div className="detail-item">
                <span>Date of Birth</span>
                <strong>{patient.dateOfBirth}</strong>
              </div>
              <div className="detail-item">
                <span>Gender</span>
                <strong>{patient.gender}</strong>
              </div>
              <div className="detail-item">
                <span>Mobile Number</span>
                <strong>{patient.mobile}</strong>
              </div>
              <div className="detail-item">
                <span>Registration Type</span>
                <strong>
                  {patient.registrationType === "NEW" ? "New" : "Follow-up"}
                </strong>
              </div>
              <div className="detail-item">
                <span>Registration Date</span>
                <strong>{patient.registrationDate}</strong>
              </div>
              <div className="detail-item full-span">
                <span>Residential Address</span>
                <strong>{patient.address}</strong>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
              <button className="btn btn-primary" onClick={() => setIsEditing(true)}>
                Edit Details
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleSave} className="form-layout">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Date of Birth *</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  max={new Date().toISOString().split("T")[0]}
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Gender *</label>
                <select name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Mobile Number *</label>
                <input
                  type="text"
                  name="mobile"
                  maxLength="10"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Registration Type *</label>
                <select
                  name="registrationType"
                  value={formData.registrationType}
                  onChange={handleChange}
                >
                  <option value="NEW">New</option>
                  <option value="FOLLOW_UP">Follow-up</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Address *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setIsEditing(false);
                  setModalError("");
                }}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
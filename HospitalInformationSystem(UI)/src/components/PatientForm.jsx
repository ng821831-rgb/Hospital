import { useState } from "react";
import { patientApi } from "../api/patientApi";

const INITIAL_STATE = {
  name: "",
  dateOfBirth: "",
  gender: "Male",
  mobile: "",
  address: "",
  registrationType: "NEW",
};

export default function PatientForm({ onSuccess, onError }) {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const saved = await patientApi.register(formData);
      setFormData(INITIAL_STATE);
      onSuccess(`Patient registered successfully! Generated Patient ID: #${saved.patientId}`);
    } catch (err) {
      onError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <div className="card-header">
        <h2>New Patient Registration</h2>
        <p>Enter mandatory details to generate a unique Patient ID</p>
      </div>

      <form onSubmit={handleSubmit} className="form-layout">
        <div className="form-group">
          <label>Full Name <span className="req">*</span></label>
          <input
            type="text"
            name="name"
            placeholder="e.g., Aarav Sharma"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Date of Birth <span className="req">*</span></label>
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
            <label>Gender <span className="req">*</span></label>
            <select name="gender" value={formData.gender} onChange={handleChange}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Mobile Number <span className="req">*</span></label>
            <input
              type="text"
              name="mobile"
              maxLength="10"
              placeholder="10-digit mobile number"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Registration Type <span className="req">*</span></label>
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
          <label>Residential Address <span className="req">*</span></label>
          <input
            type="text"
            name="address"
            placeholder="House No, Street, City, State"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
          {loading ? "Registering Patient..." : "Register & Generate ID"}
        </button>
      </form>
    </div>
  );
}
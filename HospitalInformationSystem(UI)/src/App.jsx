import { useEffect, useState } from "react";
import { patientApi } from "./api/patientApi";
import Navbar from "./components/Navbar";
import PatientForm from "./components/PatientForm";
import PatientDirectory from "./components/PatientDirectory";
import PatientModal from "./components/PatientModal";
import "./App.css";

export default function App() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [banner, setBanner] = useState({ type: "", text: "" });

  const showBanner = (type, text) => {
    setBanner({ type, text });
  };

  const fetchAllPatients = async () => {
    setLoading(true);
    try {
      const data = await patientApi.getAll();
      setPatients(data);
    } catch (err) {
      showBanner("error", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllPatients();
  }, []);

  const handleSearchById = async (patientId) => {
    setBanner({ type: "", text: "" });
    setLoading(true);
    try {
      const patient = await patientApi.searchById(patientId);
      setPatients([patient]);
      setSelectedPatient(patient);
    } catch (err) {
      showBanner("error", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleViewPatient = async (patientId) => {
    setBanner({ type: "", text: "" });
    try {
      const data = await patientApi.getById(patientId);
      setSelectedPatient(data);
    } catch (err) {
      showBanner("error", err.message);
    }
  };

  return (
    <div className="app-layout">
      <Navbar totalPatients={patients.length} />

      <main className="main-container">
        {banner.text && (
          <div className={`alert alert-${banner.type}`}>
            <span>{banner.text}</span>
            <button
              className="alert-close"
              onClick={() => setBanner({ type: "", text: "" })}
            >
              ×
            </button>
          </div>
        )}

        <div className="dashboard-grid">
          <PatientForm
            onSuccess={(msg) => {
              showBanner("success", msg);
              fetchAllPatients();
            }}
            onError={(msg) => showBanner("error", msg)}
          />

          <PatientDirectory
            patients={patients}
            loading={loading}
            onSearchById={handleSearchById}
            onReset={() => {
              setBanner({ type: "", text: "" });
              fetchAllPatients();
            }}
            onViewPatient={handleViewPatient}
          />
        </div>
      </main>

      {selectedPatient && (
        <PatientModal
          patient={selectedPatient}
          onClose={() => setSelectedPatient(null)}
          onUpdated={(updatedPatient, msg) => {
            setSelectedPatient(updatedPatient);
            showBanner("success", msg);
            fetchAllPatients();
          }}
        />
      )}
    </div>
  );
}
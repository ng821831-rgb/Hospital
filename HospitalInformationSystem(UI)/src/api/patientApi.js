const BASE_URL = "http://localhost:8081/api/patients";

async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Error ${response.status}: Request failed`);
  }
  return data;
}

export const patientApi = {
  // 1. Register New Patient
  register: async (patientData) => {
    const res = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patientData),
    });
    return handleResponse(res);
  },

  // 2. Get All Patients
  getAll: async () => {
    const res = await fetch(BASE_URL);
    return handleResponse(res);
  },

  // 3. Search by Patient ID
  searchById: async (patientId) => {
    const res = await fetch(`${BASE_URL}/search?patientId=${encodeURIComponent(patientId)}`);
    return handleResponse(res);
  },

  // 4. View Single Patient Details
  getById: async (id) => {
    const res = await fetch(`${BASE_URL}/${id}`);
    return handleResponse(res);
  },

  // 5. Update Patient Details
  update: async (id, patientData) => {
    const res = await fetch(`${BASE_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patientData),
    });
    return handleResponse(res);
  },
};
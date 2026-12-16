package com.Hospital.System.Service;

import com.Hospital.System.DTO.PatientDTO;
import java.util.List;

public interface PatientService {

    PatientDTO registerPatient(PatientDTO patientDTO);

    List<PatientDTO> getAllPatients();

    PatientDTO getPatientById(Long patientId);

    PatientDTO updatePatient(Long patientId, PatientDTO updatedDTO);
}
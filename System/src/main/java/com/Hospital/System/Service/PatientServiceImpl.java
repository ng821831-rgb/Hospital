package com.Hospital.System.Service;

import com.Hospital.System.DTO.PatientDTO;
import com.Hospital.System.Entity.Patient;
import com.Hospital.System.Repository.PatientRepo;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class PatientServiceImpl implements PatientService {

    @Autowired
    private PatientRepo patientRepo;

    @Autowired
    private ModelMapper modelMapper;


    @Override
    public PatientDTO registerPatient(PatientDTO patientDTO) {
        Patient existing = patientRepo.findByMobile(patientDTO.getMobile().trim());
        if (existing != null) {
            throw new RuntimeException(
                    "Duplicate record: Mobile " + existing.getMobile() + " is already registered with Patient ID #" + existing.getPatientId()
            );
        }

        Patient patient = modelMapper.map(patientDTO, Patient.class);
        Patient saved = patientRepo.save(patient);
        return modelMapper.map(saved, PatientDTO.class);
    }


    @Override
    public List<PatientDTO> getAllPatients() {
        List<Patient> allPatients = patientRepo.findAll();
        List<PatientDTO> dtoList = new ArrayList<>();

        for (Patient p : allPatients) {
            dtoList.add(modelMapper.map(p, PatientDTO.class));
        }
        return dtoList;
    }


    // 3. Search & View Patient By Patient ID
    @Override
    public PatientDTO getPatientById(Long patientId) {
        if (!patientRepo.existsById(patientId)) {
            throw new RuntimeException("Patient not found with ID: #" + patientId);
        }
        Patient patient = patientRepo.getById(patientId);
        return modelMapper.map(patient, PatientDTO.class);
    }

    // 4. Update Permitted Information
    @Override
    public PatientDTO updatePatient(Long patientId, PatientDTO updatedDTO) {
        if (!patientRepo.existsById(patientId)) {
            throw new RuntimeException("Patient not found with ID: #" + patientId);
        }
        Patient oldPatient = patientRepo.getById(patientId);
        String newMobile = updatedDTO.getMobile().trim();


        Patient existingPatient = patientRepo.findByMobile(newMobile);
        if (existingPatient != null) {

            Long existingId = existingPatient.getPatientId();

            if (!existingId.equals(patientId)) {
                throw new RuntimeException("Mobile number " + newMobile + " is already used by Patient ID #" + existingId);
            }
        }

        oldPatient.setName(updatedDTO.getName());
        oldPatient.setDateOfBirth(updatedDTO.getDateOfBirth());
        oldPatient.setGender(updatedDTO.getGender());
        oldPatient.setMobile(updatedDTO.getMobile());
        oldPatient.setAddress(updatedDTO.getAddress());
        oldPatient.setRegistrationType(updatedDTO.getRegistrationType());

        Patient saved = patientRepo.save(oldPatient);
        return modelMapper.map(saved, PatientDTO.class);
    }
}
package com.Hospital.System.Repository;

import com.Hospital.System.Entity.Patient;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientRepo extends JpaRepository<Patient, Long> {
    Patient findByMobile(String mobile);
}
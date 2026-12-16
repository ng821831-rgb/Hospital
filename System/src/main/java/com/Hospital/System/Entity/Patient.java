package com.Hospital.System.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;

@Entity
@Table(name = "patient_records") // Yahan apna naya table name daal do
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long patientId;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false)
    private LocalDate dateOfBirth;

    @Column(nullable = false, length = 10)
    private String gender;

    @Column(nullable = false, unique = true, length = 10)
    private String mobile;

    @Column(nullable = false, length = 255)
    private String address;

    @Column(nullable = false, length = 20)
    private String registrationType;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDate registrationDate;

    @PrePersist
    public void setDefaultType() {
        if (this.registrationType == null || this.registrationType.isEmpty()) {
            this.registrationType = "NEW";
        }
    }
}
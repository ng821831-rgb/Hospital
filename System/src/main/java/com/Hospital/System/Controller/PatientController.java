package com.Hospital.System.Controller;

import com.Hospital.System.DTO.PatientDTO;
import com.Hospital.System.Service.PatientService;
import jakarta.validation.ConstraintViolationException;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "http://localhost:5173")
@Validated
public class PatientController {

    @Autowired
    private PatientService patientService;


    @PostMapping
    public ResponseEntity<PatientDTO> register(@Valid @RequestBody PatientDTO patientDTO) {
        return ResponseEntity.ok(patientService.registerPatient(patientDTO));
    }


    @GetMapping
    public ResponseEntity<List<PatientDTO>> getAll() {
        return ResponseEntity.ok(patientService.getAllPatients());
    }


    @GetMapping("/search")
    public ResponseEntity<PatientDTO> searchByPatientId(
            @RequestParam
            @NotNull(message = "Patient ID is required")
            @Positive(message = "Patient ID must be a positive number")
            Long patientId) {
        return ResponseEntity.ok(patientService.getPatientById(patientId));
    }


    @GetMapping("/{id}")
    public ResponseEntity<PatientDTO> viewPatientDetails(
            @PathVariable @Positive(message = "Patient ID must be a positive number") Long id) {
        return ResponseEntity.ok(patientService.getPatientById(id));
    }


    @PutMapping("/{id}")
    public ResponseEntity<PatientDTO> update(
            @PathVariable @Positive(message = "Patient ID must be a positive number") Long id,
            @Valid @RequestBody PatientDTO patientDTO) {
        return ResponseEntity.ok(patientService.updatePatient(id, patientDTO));
    }


    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<?> handleRuntime(RuntimeException ex) {
        HttpStatus status = ex.getMessage().startsWith("Duplicate")
                ? HttpStatus.CONFLICT
                : HttpStatus.BAD_REQUEST;
        return ResponseEntity.status(status).body(Map.of("message", ex.getMessage()));
    }


    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<?> handleValidation(MethodArgumentNotValidException ex) {
        String msg = ex.getBindingResult().getFieldErrors().get(0).getDefaultMessage();
        return ResponseEntity.badRequest().body(Map.of("message", msg));
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<?> handleParamValidation(ConstraintViolationException ex) {
        String msg = ex.getConstraintViolations().iterator().next().getMessage();
        return ResponseEntity.badRequest().body(Map.of("message", msg));
    }

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<?> handleTypeMismatch(MethodArgumentTypeMismatchException ex) {
        return ResponseEntity.badRequest().body(Map.of("message", "Please enter a valid numeric Patient ID"));
    }
}
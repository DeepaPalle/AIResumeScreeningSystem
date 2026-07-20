package com.AIResumeScreeningSystem.backend.service;



import java.util.Optional;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.AIResumeScreeningSystem.backend.dto.RegisterRequest;
import com.AIResumeScreeningSystem.backend.entity.Recruiter;
import com.AIResumeScreeningSystem.backend.repository.RecruiterRepository;

@Service
public class RecruiterService {

    private final RecruiterRepository repository;
    private final PasswordEncoder passwordEncoder;

    public RecruiterService(RecruiterRepository repository,
                            PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    public Recruiter register(RegisterRequest request) {

        Optional<Recruiter> recruiter =
                repository.findByEmail(request.getEmail());

        if(recruiter.isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        Recruiter user = Recruiter.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .build();

        return repository.save(user);
    }
    public Recruiter findByEmail(String email){

    return repository.findByEmail(email)
            .orElseThrow(() ->
                    new RuntimeException("Recruiter not found"));

}

}

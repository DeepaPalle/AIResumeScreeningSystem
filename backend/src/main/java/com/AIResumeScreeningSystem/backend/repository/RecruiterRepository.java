package com.AIResumeScreeningSystem.backend.repository;



import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.AIResumeScreeningSystem.backend.entity.Recruiter;

public interface RecruiterRepository
        extends JpaRepository<Recruiter, Long> {

    Optional<Recruiter> findByEmail(String email);

}
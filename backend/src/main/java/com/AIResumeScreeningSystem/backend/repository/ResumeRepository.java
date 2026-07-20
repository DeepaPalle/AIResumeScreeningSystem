package com.AIResumeScreeningSystem.backend.repository;

import com.AIResumeScreeningSystem.backend.entity.Resume;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ResumeRepository 
        extends JpaRepository<Resume, Long> {

}
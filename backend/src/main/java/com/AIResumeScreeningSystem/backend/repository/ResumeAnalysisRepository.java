package com.AIResumeScreeningSystem.backend.repository;


import com.AIResumeScreeningSystem.backend.entity.ResumeAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ResumeAnalysisRepository
        extends JpaRepository<ResumeAnalysis, Long> {

    List<ResumeAnalysis> findByJobIdOrderByScoreDesc(Long jobId);

}

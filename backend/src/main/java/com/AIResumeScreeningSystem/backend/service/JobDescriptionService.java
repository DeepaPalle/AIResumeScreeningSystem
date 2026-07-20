package com.AIResumeScreeningSystem.backend.service;

import com.AIResumeScreeningSystem.backend.dto.JobDescriptionRequest;
import com.AIResumeScreeningSystem.backend.entity.JobDescription;
import com.AIResumeScreeningSystem.backend.repository.JobDescriptionRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobDescriptionService {

    private final JobDescriptionRepository repository;

    public JobDescriptionService(JobDescriptionRepository repository) {
        this.repository = repository;
    }

    public JobDescription create(JobDescriptionRequest request) {

        JobDescription jd = JobDescription.builder()
                .jobTitle(request.getJobTitle())
                .company(request.getCompany())
                .description(request.getDescription())
                .requiredSkills(request.getRequiredSkills())
                .experience(request.getExperience())
                .build();

        return repository.save(jd);
    }

    public List<JobDescription> getAll() {
        return repository.findAll();
    }
}
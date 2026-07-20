package com.AIResumeScreeningSystem.backend.controller;

import com.AIResumeScreeningSystem.backend.dto.JobDescriptionRequest;
import com.AIResumeScreeningSystem.backend.entity.JobDescription;
import com.AIResumeScreeningSystem.backend.service.JobDescriptionService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobDescriptionController {

    private final JobDescriptionService service;

    public JobDescriptionController(JobDescriptionService service) {
        this.service = service;
    }

    @PostMapping
    public JobDescription createJob(
            @RequestBody JobDescriptionRequest request) {
        System.out.println("========== JOB POST REACHED ==========");
        return service.create(request);
    }

    @GetMapping
    public List<JobDescription> getJobs() {
        return service.getAll();
    }
}
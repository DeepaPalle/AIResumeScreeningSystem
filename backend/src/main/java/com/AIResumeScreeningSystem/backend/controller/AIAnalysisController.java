package com.AIResumeScreeningSystem.backend.controller;


import com.AIResumeScreeningSystem.backend.dto.AnalysisRequest;
import com.AIResumeScreeningSystem.backend.entity.ResumeAnalysis;
import com.AIResumeScreeningSystem.backend.repository.ResumeAnalysisRepository;
import com.AIResumeScreeningSystem.backend.service.AIAnalysisService;
import com.AIResumeScreeningSystem.backend.entity.ResumeAnalysis;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import com.AIResumeScreeningSystem.backend.repository.ResumeAnalysisRepository;
@RestController
@RequestMapping("/api/analysis")
public class AIAnalysisController {


    private final AIAnalysisService service;
    private final ResumeAnalysisRepository repository;
    
    public AIAnalysisController(
        AIAnalysisService service,
        ResumeAnalysisRepository repository) {

    this.service = service;
    this.repository = repository;
}


    @PostMapping("/test")
    public String test(){

        return service.testGemini();

    }


    @PostMapping("/analyze")
    public String analyze(
            @RequestBody AnalysisRequest request){


        return service.analyzeResume(
                request.getResumeText(),
                request.getJobDescription()
        );

    }
    @PostMapping("/save/{resumeId}/{jobId}")
public ResumeAnalysis saveAnalysis(
        @PathVariable Long resumeId,
        @PathVariable Long jobId,
        @RequestBody AnalysisRequest request) throws Exception {

    return service.saveAnalysis(
            resumeId,
            jobId,
            request.getResumeText(),
            request.getJobDescription()
    );
}
@GetMapping("/rank/{jobId}")
public ResponseEntity<List<ResumeAnalysis>> getRankedCandidates(
        @PathVariable Long jobId) {

    return ResponseEntity.ok(
            service.getRankedCandidates(jobId)
    );
}

}
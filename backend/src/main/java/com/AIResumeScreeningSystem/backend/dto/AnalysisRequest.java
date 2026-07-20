package com.AIResumeScreeningSystem.backend.dto;

import lombok.Data;

@Data
public class AnalysisRequest {

    private Long resumeId;

    private Long jobId;

    private String resumeText;

    private String jobDescription;

}
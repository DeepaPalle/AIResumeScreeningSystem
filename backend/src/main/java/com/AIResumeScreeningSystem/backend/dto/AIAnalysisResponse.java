package com.AIResumeScreeningSystem.backend.dto;

import lombok.Data;


@Data
public class AIAnalysisResponse {

    private double score;

    private String matchedSkills;

    private String missingSkills;

    private String summary;

    private String recommendation;

}
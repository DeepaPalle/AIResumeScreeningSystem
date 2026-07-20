package com.AIResumeScreeningSystem.backend.dto;

import lombok.Data;

@Data
public class JobDescriptionRequest {

    private String jobTitle;
    private String company;
    private String description;
    private String requiredSkills;
    private Integer experience;
}
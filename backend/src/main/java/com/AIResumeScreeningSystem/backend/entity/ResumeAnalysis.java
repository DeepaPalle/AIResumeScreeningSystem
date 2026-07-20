package com.AIResumeScreeningSystem.backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ResumeAnalysis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long resumeId;

    private Long jobId;
@Lob
@Column(columnDefinition = "LONGTEXT")
private String analysis;

    private Integer score;
   @Column(columnDefinition = "LONGTEXT")
private String recommendation;

    @Column(columnDefinition = "LONGTEXT")
    private String matchedSkills;

    @Column(columnDefinition = "LONGTEXT")
    private String missingSkills;

    @Column(columnDefinition = "LONGTEXT")
    private String summary;
}
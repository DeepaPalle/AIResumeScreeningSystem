package com.AIResumeScreeningSystem.backend.service;


import com.AIResumeScreeningSystem.backend.entity.ResumeAnalysis;
import com.AIResumeScreeningSystem.backend.repository.ResumeAnalysisRepository;
import com.google.genai.Client;
import com.google.genai.types.GenerateContentResponse;

import org.springframework.stereotype.Service;
import com.AIResumeScreeningSystem.backend.dto.AIResponse;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.List;

@Service
public class AIAnalysisService {


    private final Client client;
    private final ResumeAnalysisRepository repository;

    public AIAnalysisService(
        Client client,
        ResumeAnalysisRepository repository){

    this.client = client;
    this.repository = repository;
}

   public String testGemini(){

    return "Gemini connection successful";

}

    public String analyze(
        String resumeText,
        String jobDescription){


    System.out.println("AI Analysis Started");


    String prompt = """
Analyze the resume against the job description.

Resume:
%s

Job Description:
%s

Return ONLY valid JSON in this format:

{
  "score": 0,
  "matchedSkills": "",
  "missingSkills": "",
  "summary": "",
  "recommendation": ""
}

Do not include markdown, code fences, or explanations.
Return only the JSON object.
""".formatted(
        resumeText,
        jobDescription
);


    System.out.println("Sending request to Gemini");


    GenerateContentResponse response =
            client.models.generateContent(
                    "gemini-2.5-flash",
                    prompt,
                    null
            );


    System.out.println("Gemini Response Received");


    return cleanJson(response.text());

}

    /**
     * Gemini occasionally wraps JSON in ```json ... ``` fences even when told
     * not to. Strip those (and any stray leading/trailing text) so downstream
     * JSON parsing never breaks.
     */
    private String cleanJson(String raw) {

        if (raw == null) {
            return raw;
        }

        String text = raw.trim();

        if (text.startsWith("```")) {
            // Drop the opening fence line (```json or ```)
            int firstNewline = text.indexOf('\n');
            if (firstNewline != -1) {
                text = text.substring(firstNewline + 1);
            }

            // Drop the closing fence
            int lastFence = text.lastIndexOf("```");
            if (lastFence != -1) {
                text = text.substring(0, lastFence);
            }
        }

        return text.trim();
    }

public ResumeAnalysis saveAnalysis(
        Long resumeId,
        Long jobId,
        String resumeText,
        String jobDescription) throws Exception {


   String result = analyze(resumeText, jobDescription);

ObjectMapper mapper = new ObjectMapper();

AIResponse ai =
        mapper.readValue(result, AIResponse.class);

ResumeAnalysis analysis =
        ResumeAnalysis.builder()
                .resumeId(resumeId)
                .jobId(jobId)
                .analysis(result)
                .score(ai.getScore())
                .matchedSkills(ai.getMatchedSkills())
                .missingSkills(ai.getMissingSkills())
                .summary(ai.getSummary())
                .recommendation(ai.getRecommendation())
                .build();

return repository.save(analysis);

}
    public String analyzeResume(
        String resumeText,
        String jobDescription){


    return analyze(
            resumeText,
            jobDescription
    );

}
public List<ResumeAnalysis> getRankedCandidates(Long jobId) {

    return repository.findByJobIdOrderByScoreDesc(jobId);

}

}

import api from "./api";

// Analyze Resume using Gemini AI (does not persist)
export const analyzeResume = (resumeText, jobDescription) => {
    return api.post("/analysis/analyze", {
        resumeText,
        jobDescription,
    });
};

// Save Analysis to Database
export const saveAnalysis = (
    resumeId,
    jobId,
    resumeText,
    jobDescription
) => {
    return api.post(
        `/analysis/save/${resumeId}/${jobId}`,
        {
            resumeText,
            jobDescription,
        }
    );
};

// Get Candidate Ranking for a Job (matches backend: GET /api/analysis/rank/{jobId})
export const getRanking = (jobId) => {
    return api.get(`/analysis/rank/${jobId}`);
};

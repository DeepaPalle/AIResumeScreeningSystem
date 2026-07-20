import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

import { getJobs } from "../services/jobService";
import { getResumes } from "../services/resumeService";
import { getRanking } from "../services/analysisService";

function Ranking() {

    const [jobs, setJobs] = useState([]);
    const [resumes, setResumes] = useState([]);
    const [jobId, setJobId] = useState("");
    const [rankings, setRankings] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadJobs();
        loadResumes();
    }, []);

    const loadJobs = async () => {
        try {
            const response = await getJobs();
            setJobs(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const loadResumes = async () => {
        try {
            const response = await getResumes();
            setResumes(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const candidateName = (resumeId) => {
        const resume = resumes.find((r) => r.id === resumeId);
        return resume ? resume.candidateName : `Resume #${resumeId}`;
    };

    const loadRanking = async (selectedJobId) => {

        setJobId(selectedJobId);

        if (!selectedJobId) {
            setRankings([]);
            return;
        }

        try {
            setLoading(true);
            const response = await getRanking(selectedJobId);
            setRankings(response.data);
        } catch (error) {
            console.log(error);
            alert("Could not load ranking for this job");
        } finally {
            setLoading(false);
        }
    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h2>Candidate Ranking</h2>

                <p>Select a job to see candidates ranked by AI match score (highest first).</p>

                <select
                    value={jobId}
                    onChange={(e) => loadRanking(e.target.value)}
                    style={{ padding: "8px", minWidth: "250px" }}
                >
                    <option value="">Select Job</option>

                    {jobs.map((job) => (
                        <option key={job.id} value={job.id}>
                            {job.jobTitle} {job.company ? `- ${job.company}` : ""}
                        </option>
                    ))}
                </select>

                {loading && <p>Loading ranking...</p>}

                {!loading && jobId && rankings.length === 0 && (
                    <p style={{ marginTop: "20px" }}>
                        No analyzed candidates for this job yet. Run an AI analysis first.
                    </p>
                )}

                {rankings.length > 0 && (

                    <table
                        border="1"
                        cellPadding="10"
                        style={{ borderCollapse: "collapse", width: "100%", marginTop: "20px" }}
                    >

                        <thead>
                            <tr>
                                <th>Rank</th>
                                <th>Candidate</th>
                                <th>Score</th>
                                <th>Matched Skills</th>
                                <th>Missing Skills</th>
                                <th>Recommendation</th>
                            </tr>
                        </thead>

                        <tbody>

                            {rankings.map((entry, index) => (

                                <tr key={entry.id}>
                                    <td>{index + 1}</td>
                                    <td>{candidateName(entry.resumeId)}</td>
                                    <td>{entry.score}%</td>
                                    <td>{entry.matchedSkills}</td>
                                    <td>{entry.missingSkills}</td>
                                    <td>{entry.recommendation}</td>
                                </tr>

                            ))}

                        </tbody>

                    </table>

                )}

            </div>

        </div>

    );

}

export default Ranking;

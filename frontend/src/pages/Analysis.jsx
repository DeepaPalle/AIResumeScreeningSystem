import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

import { getJobs } from "../services/jobService";
import { getResumes } from "../services/resumeService";
import {
    analyzeResume,
    saveAnalysis
} from "../services/analysisService";


// Defensive parser: axios auto-parses response bodies that "look like"
// JSON, so `raw` may already be an object even though the backend sends it
// as plain text. Handle both cases, and also strip ```json fences in case
// Gemini wraps its output despite being told not to.
const parseAIResult = (raw) => {

    if (raw && typeof raw === "object") {
        return raw;
    }

    let text = String(raw).trim();

    if (text.startsWith("```")) {
        text = text.replace(/^```(json)?/, "").replace(/```$/, "").trim();
    }

    return JSON.parse(text);
};

function Analysis() {


    const [jobs, setJobs] = useState([]);
    const [resumes, setResumes] = useState([]);

    const [jobId, setJobId] = useState("");
    const [resumeId, setResumeId] = useState("");

    const [result, setResult] = useState(null);

    const [loading, setLoading] = useState(false);



    useEffect(() => {

        loadJobs();
        loadResumes();

    }, []);



    const loadJobs = async () => {

        try {

            const response = await getJobs();

            setJobs(response.data);

        } catch(error) {

            console.log(error);

        }

    };



    const loadResumes = async () => {

        try {

            const response = await getResumes();

            setResumes(response.data);

        } catch(error) {

            console.log(error);

        }

    };




    const handleAnalysis = async () => {


        if(!jobId || !resumeId){

            alert("Select Job and Resume");

            return;
        }


        const selectedJob =
            jobs.find(
                job => job.id == jobId
            );


        const selectedResume =
            resumes.find(
                resume => resume.id == resumeId
            );


        try {


            setLoading(true);


            const response =
                await analyzeResume(
                    selectedResume.extractedText,
                    selectedJob.description
                );


            const aiResult =
                parseAIResult(response.data);


            setResult(aiResult);



            await saveAnalysis(
                selectedResume.id,
                selectedJob.id,
                selectedResume.extractedText,
                selectedJob.description
            );


            alert("Analysis Saved Successfully");


        }
        catch(error){

            console.log(error);

            alert("AI Analysis Failed");

        }
        finally{

            setLoading(false);

        }

    };



    return (

        <div>

            <Navbar />


            <div style={{
                padding:"30px"
            }}>


                <h1>
                    AI Resume Analysis
                </h1>



                <div>


                    <h3>
                        Select Job Description
                    </h3>


                    <select
                        value={jobId}
                        onChange={
                            e=>setJobId(e.target.value)
                        }
                    >

                        <option value="">
                            Select Job
                        </option>


                        {
                            jobs.map(job=>(

                                <option
                                    key={job.id}
                                    value={job.id}
                                >

                                    {job.jobTitle}

                                </option>

                            ))
                        }


                    </select>


                </div>


                <br/>


                <div>


                    <h3>
                        Select Resume
                    </h3>


                    <select
                        value={resumeId}
                        onChange={
                            e=>setResumeId(e.target.value)
                        }
                    >


                        <option value="">
                            Select Resume
                        </option>


                        {
                            resumes.map(resume=>(

                                <option
                                    key={resume.id}
                                    value={resume.id}
                                >

                                    {resume.candidateName}

                                </option>

                            ))
                        }


                    </select>


                </div>



                <br/>


                <button
                    onClick={handleAnalysis}
                >

                    {
                        loading
                        ?
                        "Analyzing..."
                        :
                        "Analyze With Gemini AI"
                    }


                </button>



                {
                    result &&


                    <div style={{
                        marginTop:"30px",
                        padding:"20px",
                        border:"1px solid gray",
                        borderRadius:"10px"
                    }}>


                        <h2>
                            Result
                        </h2>



                        <h3>
                            Score : {result.score}%
                        </h3>



                        <p>
                            <b>
                            Matched Skills:
                            </b>
                            <br/>
                            {result.matchedSkills}
                        </p>



                        <p>
                            <b>
                            Missing Skills:
                            </b>
                            <br/>
                            {result.missingSkills}
                        </p>



                        <p>
                            <b>
                            Summary:
                            </b>
                            <br/>
                            {result.summary}
                        </p>



                        <p>
                            <b>
                            Recommendation:
                            </b>
                            <br/>
                            {result.recommendation}
                        </p>



                    </div>

                }



            </div>


        </div>

    );

}


export default Analysis;
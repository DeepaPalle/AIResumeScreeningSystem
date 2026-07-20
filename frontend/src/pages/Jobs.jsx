import { useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Jobs() {

    const [jobTitle, setJobTitle] = useState("");
    const [company, setCompany] = useState("");
    const [description, setDescription] = useState("");
    const [requiredSkills, setRequiredSkills] = useState("");
    const [experience, setExperience] = useState("");

    const saveJob = async () => {

        if (!jobTitle || !description) {
            alert("Job Title and Description are required");
            return;
        }

        try {

            await api.post("/jobs", {

                jobTitle,
                company,
                description,
                requiredSkills,
                experience: experience ? Number(experience) : null

            });

            alert("Job Description Saved");

            setJobTitle("");
            setCompany("");
            setDescription("");
            setRequiredSkills("");
            setExperience("");

        } catch (err) {

            console.log(err);
            alert("Error saving job");

        }

    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: 20 }}>

                <h2>Create Job Description</h2>

                <br/>

                <input
                    type="text"
                    placeholder="Job Title"
                    value={jobTitle}
                    onChange={(e)=>setJobTitle(e.target.value)}
                    style={{width:"400px"}}
                />

                <br/><br/>

                <input
                    type="text"
                    placeholder="Company"
                    value={company}
                    onChange={(e)=>setCompany(e.target.value)}
                    style={{width:"400px"}}
                />

                <br/><br/>

                <textarea
                    rows="8"
                    placeholder="Job Description"
                    value={description}
                    onChange={(e)=>setDescription(e.target.value)}
                    style={{width:"400px"}}
                />

                <br/><br/>

                <input
                    type="text"
                    placeholder="Required Skills"
                    value={requiredSkills}
                    onChange={(e)=>setRequiredSkills(e.target.value)}
                    style={{width:"400px"}}
                />

                <br/><br/>

                <input
                    type="number"
                    placeholder="Experience (Years)"
                    value={experience}
                    onChange={(e)=>setExperience(e.target.value)}
                    style={{width:"400px"}}
                />

                <br/><br/>

                <button onClick={saveJob}>
                    Save Job
                </button>

            </div>

        </div>

    );
}

export default Jobs;

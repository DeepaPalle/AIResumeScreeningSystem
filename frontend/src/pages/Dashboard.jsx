import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {

    const navigate = useNavigate();

    return (

        <div>

            <Navbar />

            <div style={{ padding: "30px" }}>

                <h1>Dashboard</h1>

                <p>Welcome to AI Resume Screening System.</p>

                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2,1fr)",
                        gap: "20px",
                        marginTop: "30px"
                    }}
                >

                    <div
                        onClick={() => navigate("/jobs")}
                        style={{
                            background: "#2196f3",
                            color: "white",
                            padding: "20px",
                            borderRadius: "10px",
                            cursor: "pointer"
                        }}
                    >
                        <h2>Create Job Description</h2>
                        <p>Add new job requirements.</p>
                    </div>

                    <div
                        onClick={() => navigate("/resumes")}
                        style={{
                            background: "#4caf50",
                            color: "white",
                            padding: "20px",
                            borderRadius: "10px",
                            cursor: "pointer"
                        }}
                    >
                        <h2>Upload Resume</h2>
                        <p>Upload candidate resumes.</p>
                    </div>

                    <div
                        onClick={() => navigate("/analysis")}
                        style={{
                            background: "#ff9800",
                            color: "white",
                            padding: "20px",
                            borderRadius: "10px",
                            cursor: "pointer"
                        }}
                    >
                        <h2>AI Analysis</h2>
                        <p>Analyze resumes using Gemini AI.</p>
                    </div>

                    <div
                        onClick={() => navigate("/ranking")}
                        style={{
                            background: "#9c27b0",
                            color: "white",
                            padding: "20px",
                            borderRadius: "10px",
                            cursor: "pointer"
                        }}
                    >
                        <h2>Candidate Ranking</h2>
                        <p>View ranked candidates.</p>
                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;
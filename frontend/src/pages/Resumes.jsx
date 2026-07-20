import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

function Resumes() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [file, setFile] = useState(null);

    const [resumes, setResumes] = useState([]);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        loadResumes();
    }, []);

    const loadResumes = async () => {
        try {
            const response = await api.get("/resumes");
            setResumes(response.data);
        } catch (error) {
            console.log(error);
        }
    };

    const uploadResume = async () => {

        if (!name || !email || !file) {
            alert("Fill all fields");
            return;
        }

        const formData = new FormData();

        formData.append("name", name);
        formData.append("email", email);
        formData.append("file", file);

        try {

            setUploading(true);

            await api.post("/resumes/upload", formData);

            alert("Resume Uploaded Successfully");

            setName("");
            setEmail("");
            setFile(null);

            loadResumes();

        } catch (error) {

            console.log(error);

            if (error.response) {
                console.log(error.response.data);
            }

            alert("Upload Failed");

        } finally {

            setUploading(false);

        }
    };

    return (

        <div>

            <Navbar />

            <div style={{ padding: 30 }}>

                <h2>Upload Resume</h2>

                <input
                    type="text"
                    placeholder="Candidate Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <br /><br />

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br /><br />

                <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setFile(e.target.files[0])}
                />

                <br /><br />

                <button onClick={uploadResume} disabled={uploading}>
                    {uploading ? "Uploading..." : "Upload Resume"}
                </button>

                <hr />

                <h2>Uploaded Resumes</h2>

                <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "100%" }}>

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Candidate</th>
                            <th>Email</th>
                            <th>File Name</th>
                        </tr>
                    </thead>

                    <tbody>

                        {resumes.map((resume) => (

                            <tr key={resume.id}>
                                <td>{resume.id}</td>
                                <td>{resume.candidateName}</td>
                                <td>{resume.email}</td>
                                <td>{resume.fileName}</td>
                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        </div>

    );
}

export default Resumes;

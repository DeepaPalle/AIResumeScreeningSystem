import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const register = async () => {

        if (!name || !email || !password) {
            alert("Please fill in all fields");
            return;
        }

        try {

            setLoading(true);

            await api.post("/auth/register", {
                name,
                email,
                password
            });

            alert("Registration Successful. Please login.");

            navigate("/");

        } catch (err) {

            console.log(err);

            const message =
                err.response && err.response.data && err.response.data.message
                    ? err.response.data.message
                    : "Registration Failed";

            alert(message);

        } finally {

            setLoading(false);

        }

    };

    return (

        <div style={{ padding: 40 }}>

            <h2>AI Resume Screening System</h2>
            <h3>Recruiter Registration</h3>

            <input
                type="text"
                placeholder="Full Name"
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
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <button onClick={register} disabled={loading}>
                {loading ? "Registering..." : "Register"}
            </button>

            <p style={{ marginTop: "15px" }}>
                Already have an account? <Link to="/">Login</Link>
            </p>

        </div>

    );
}

export default Register;

import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (

        <nav
            style={{
                background: "#1976d2",
                padding: "15px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                color: "white"
            }}
        >

            <h2>AI Resume Screening System</h2>

            <div>

                <Link
                    to="/dashboard"
                    style={{ color: "white", marginRight: "20px" }}
                >
                    Dashboard
                </Link>

                <Link
                    to="/jobs"
                    style={{ color: "white", marginRight: "20px" }}
                >
                    Jobs
                </Link>

                <Link
                    to="/resumes"
                    style={{ color: "white", marginRight: "20px" }}
                >
                    Resumes
                </Link>

                <Link
                    to="/analysis"
                    style={{ color: "white", marginRight: "20px" }}
                >
                    Analysis
                </Link>

                <Link
                    to="/ranking"
                    style={{ color: "white", marginRight: "20px" }}
                >
                    Ranking
                </Link>

                <button onClick={logout}>
                    Logout
                </button>

            </div>

        </nav>

    );

}

export default Navbar;
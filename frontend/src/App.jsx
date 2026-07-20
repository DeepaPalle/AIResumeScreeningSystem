import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import Resumes from "./pages/Resumes";
import Analysis from "./pages/Analysis";
import Ranking from "./pages/Ranking";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <Routes>

            <Route path="/" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/jobs"
                element={
                    <ProtectedRoute>
                        <Jobs />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/resumes"
                element={
                    <ProtectedRoute>
                        <Resumes />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/analysis"
                element={
                    <ProtectedRoute>
                        <Analysis />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/ranking"
                element={
                    <ProtectedRoute>
                        <Ranking />
                    </ProtectedRoute>
                }
            />

            <Route
                path="*"
                element={<Navigate to="/" />}
            />
           

        </Routes>
    );
}

export default App;
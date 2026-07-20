import api from "./api";

export const getResumes = () => {
    return api.get("/resumes");
};
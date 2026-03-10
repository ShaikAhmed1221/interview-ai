import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

/**
 * Generate interview report
 */
export const generateInterviewReport = async ({
  jobDescription,
  selfDescription,
  resumeFile,
}) => {
  if (!jobDescription || !selfDescription) {
    throw new Error("Job description and self description are required.");
  }

  if (!resumeFile && !selfDescription) {
    throw new Error("Resume or self description is required.");
  }

  const formData = new FormData();

  formData.append("jobDescription", jobDescription);

  if (selfDescription) {
    formData.append("selfDescription", selfDescription);
  }

  if (resumeFile) {
    formData.append("resume", resumeFile);
  }

  try {
    const response = await api.post("/api/interview/", formData);
    return response.data;
  } catch (error) {
    console.error(
      "generateInterviewReport error:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

/**
 * Get interview report by ID
 */
export const getInterviewReportById = async (interviewId) => {
  if (!interviewId) {
    throw new Error("Interview ID is required.");
  }

  try {
    const response = await api.get(`/api/interview/report/${interviewId}`);
    return response.data;
  } catch (error) {
    console.error(
      "getInterviewReportById error:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

/**
 * Get all interview reports
 */
export const getAllInterviewReports = async () => {
  try {
    const response = await api.get("/api/interview/");
    return response.data;
  } catch (error) {
    console.error(
      "getAllInterviewReports error:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

/**
 * Generate resume PDF
 */
export const generateResumePdf = async ({ interviewReportId }) => {
  if (!interviewReportId) {
    throw new Error("Interview report ID is required.");
  }

  try {
    const response = await api.post(
      `/api/interview/resume/pdf/${interviewReportId}`,
      null,
      {
        responseType: "blob",
      },
    );

    return response.data;
  } catch (error) {
    console.error(
      "generateResumePdf error:",
      error.response?.data || error.message,
    );
    throw error;
  }
};

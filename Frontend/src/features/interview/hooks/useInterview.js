import {
  getAllInterviewReports,
  generateInterviewReport,
  getInterviewReportById,
  generateResumePdf,
} from "../services/interview.api";
import { useContext, useEffect } from "react";
import { InterviewContext } from "../interview.context";
import { useParams } from "react-router";

export const useInterview = () => {
  const context = useContext(InterviewContext);
  const { interviewId } = useParams();

  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }

  const { loading, setLoading, report, setReport, reports, setReports } =
    context;

  // -------------------------
  // Generate Report
  // -------------------------
  const generateReport = async ({
    jobDescription,
    selfDescription,
    resumeFile,
  }) => {
    setLoading(true);

    try {
      const response = await generateInterviewReport({
        jobDescription,
        selfDescription,
        resumeFile,
      });

      const interviewReport = response?.interviewReport;

      if (!interviewReport) {
        throw new Error("Invalid response from server");
      }

      setReport(interviewReport);
      return interviewReport;
    } catch (error) {
      console.error("Error generating report:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // -------------------------
  // Get Report By ID
  // -------------------------
  const getReportById = async (id) => {
    if (!id) return null;

    setLoading(true);

    try {
      const response = await getInterviewReportById(id);
      const interviewReport = response?.interviewReport;

      if (!interviewReport) {
        throw new Error("Report not found");
      }

      setReport(interviewReport);
      return interviewReport;
    } catch (error) {
      console.error("Error fetching report:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  // -------------------------
  // Get All Reports
  // -------------------------
  const getReports = async () => {
    setLoading(true);

    try {
      const response = await getAllInterviewReports();
      const interviewReports = response?.interviewReports ?? [];

      setReports(interviewReports);
      return interviewReports;
    } catch (error) {
      console.error("Error fetching reports:", error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  // -------------------------
  // Download Resume PDF
  // -------------------------
  const getResumePdf = async (interviewReportId) => {
    if (!interviewReportId) return;

    setLoading(true);

    try {
      const response = await generateResumePdf({ interviewReportId });

      const url = window.URL.createObjectURL(
        new Blob([response], { type: "application/pdf" }),
      );

      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `resume_${interviewReportId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      console.error("Error generating resume PDF:", error);
    } finally {
      setLoading(false);
    }
  };

  // -------------------------
  // Auto Fetch
  // -------------------------
  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    } else {
      getReports();
    }
  }, [interviewId]);

  return {
    loading,
    report,
    reports,
    generateReport,
    getReportById,
    getReports,
    getResumePdf,
  };
};

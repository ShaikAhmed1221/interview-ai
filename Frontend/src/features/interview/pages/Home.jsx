import React, { useState, useRef } from "react";
import "../style/home.scss";
import { useInterview } from "../hooks/useInterview.js";
import { useNavigate } from "react-router";

const Home = () => {
  const { loading, generateReport, reports } = useInterview();

  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const [error, setError] = useState(null);

  const resumeInputRef = useRef(null);
  const navigate = useNavigate();

  const handleGenerateReport = async () => {
    setError(null);

    const resumeFile = resumeInputRef.current?.files?.[0] || null;
    const trimmedJob = jobDescription.trim();
    const trimmedSelf = selfDescription.trim();

    if (!trimmedJob) {
      setError("Job description is required.");
      return;
    }

    if (!resumeFile && !trimmedSelf) {
      setError("Please upload a resume OR provide a self description.");
      return;
    }

    try {
      const data = await generateReport({
        jobDescription: trimmedJob,
        selfDescription: trimmedSelf || null,
        resumeFile: resumeFile || null,
      });

      if (!data?._id) {
        setError("Failed to generate interview plan.");
        return;
      }

      navigate(`/interview/${data._id}`);
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    }
  };

  if (loading) {
    return (
      <main className="loading-screen">
        <h1>Loading your interview plan...</h1>
      </main>
    );
  }

  return (
    <div className="home-page">
      {/* Error Banner */}
      {error && <div className="error-banner">{error}</div>}

      {/* Page Header */}
      <header className="page-header">
        <h1>
          Create Your Custom <span className="highlight">Interview Plan</span>
        </h1>
        <p>
          Let our AI analyze the job requirements and your unique profile to
          build a winning strategy.
        </p>
      </header>

      {/* Main Card */}
      <div className="interview-card">
        <div className="interview-card__body">
          {/* Left Panel - Job Description */}
          <div className="panel panel--left">
            <div className="panel__header">
              <h2>Target Job Description</h2>
            </div>

            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="panel__textarea"
              placeholder="Paste the full job description here..."
              maxLength={5000}
            />

            <div className="char-counter">
              {jobDescription.length} / 5000 chars
            </div>
          </div>

          <div className="panel-divider" />

          {/* Right Panel */}
          <div className="panel panel--right">
            <div className="panel__header">
              <h2>Your Profile</h2>
            </div>

            {/* Resume Upload */}
            <div className="upload-section">
              <label className="section-label">Upload Resume</label>

              <input
                ref={resumeInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
              />
            </div>

            <div className="or-divider">
              <span>OR</span>
            </div>

            {/* Self Description */}
            <div className="self-description">
              <label className="section-label">Quick Self Description</label>

              <textarea
                value={selfDescription}
                onChange={(e) => setSelfDescription(e.target.value)}
                className="panel__textarea panel__textarea--short"
                placeholder="Briefly describe your experience, key skills, and background..."
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="interview-card__footer">
          <span className="footer-info">
            AI-Powered Strategy Generation • Approx 30s
          </span>

          <button onClick={handleGenerateReport} className="generate-btn">
            Generate My Interview Strategy
          </button>
        </div>
      </div>

      {/* Recent Reports */}
      {reports?.length > 0 && (
        <section className="recent-reports">
          <h2>My Recent Interview Plans</h2>

          <ul className="reports-list">
            {reports.map((report) => (
              <li
                key={report._id}
                className="report-item"
                onClick={() => navigate(`/interview/${report._id}`)}
              >
                <h3>{report.title || "Untitled Position"}</h3>
                <p>
                  Generated on {new Date(report.createdAt).toLocaleDateString()}
                </p>
                <p>Match Score: {report.matchScore}%</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Footer Links */}
      <footer className="page-footer">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
        <a href="#">Help Center</a>
      </footer>
    </div>
  );
};

export default Home;

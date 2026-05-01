import { useState } from "react";
import { MdCloudUpload, MdClose } from "react-icons/md";
import "./styles/Resume.css";

const Resume = () => {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === "application/pdf") {
      setResumeFile(file);
      const url = URL.createObjectURL(file);
      setUploadedUrl(url);
    } else {
      alert("Please select a valid PDF file");
    }
  };

  const handleRemove = () => {
    setResumeFile(null);
    if (uploadedUrl) {
      URL.revokeObjectURL(uploadedUrl);
    }
    setUploadedUrl(null);
  };

  const handleDownload = () => {
    if (resumeFile) {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(resumeFile);
      link.download = resumeFile.name;
      link.click();
    }
  };

  return (
    <div className="resume-section section-container" id="resume">
      <div className="resume-container">
        <h3>My Resume</h3>
        <div className="resume-content">
          <div className="resume-upload-box">
            <h4>{resumeFile ? "Resume Ready" : "Upload Your Resume"}</h4>
            {resumeFile ? (
              <div className="upload-area uploaded">
                <div className="resume-preview">
                  <div className="resume-file-info">
                    <p className="file-name">{resumeFile.name}</p>
                    <p className="file-size">
                      {(resumeFile.size / 1024).toFixed(2)} KB
                    </p>
                  </div>
                  <div className="resume-actions">
                    <button
                      onClick={handleDownload}
                      className="btn-download"
                      data-cursor="disable"
                    >
                      Download Resume
                    </button>
                    <button
                      onClick={handleRemove}
                      className="btn-remove"
                      data-cursor="disable"
                    >
                      <MdClose />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="upload-area">
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileChange}
                  id="resume-input"
                  className="resume-input"
                />
                <label htmlFor="resume-input" className="upload-label">
                  <MdCloudUpload className="upload-icon" />
                  <p>Click to upload or drag and drop</p>
                  <span>PDF only (Max 10MB)</span>
                </label>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resume;

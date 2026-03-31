import { useState } from "react";
import { motion } from "framer-motion";

const UploadForm = ({ onSubmit }) => {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [section, setSection] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const sections = [...Array(46)].map((_, i) => `Section ${i + 1}`);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please upload a PDF file");
      return;
    }

    if (!section) {
      alert("Please select a section");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const now = new Date();

      const time = now.toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });

      onSubmit({
        name,
        mobile,
        section,
        time,
      });

      setLoading(false);
    }, 2000);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Name"
        required
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="tel"
        placeholder="Enter Mobile Number"
        required
        onChange={(e) => setMobile(e.target.value)}
      />

      {/* Custom Dropdown */}
      <div className="dropdown">
        <div
          className="dropdown-header"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          {section || "Select Section"}
        </div>

        {showDropdown && (
          <div className="dropdown-list">
            {sections.map((sec, i) => (
              <div
                key={i}
                className="dropdown-item"
                onClick={() => {
                  setSection(sec);
                  setShowDropdown(false);
                }}
              >
                {sec}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CUSTOM STYLED FILE UPLOAD */}
      <div className="file-upload-wrapper">
        <input
          id="pdf-upload"
          type="file"
          accept="application/pdf"
          hidden
          onChange={(e) => setFile(e.target.files[0])}
        />
        <label htmlFor="pdf-upload" className="file-upload-label">
          <svg
            className="upload-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2a1 1 0 0 1 .993.883L13 3v11.585l2.293-2.292a1 1 0 0 1 1.32-.083l.094.083a1 1 0 0 1 .083 1.32l-.083.094-4 4a1 1 0 0 1-1.32.083l-.094-.083-4-4a1 1 0 0 1 1.32-1.497l.094.083L11 14.585V3a1 1 0 0 1 1-1zm6.5 14a1 1 0 0 1 .993.883L19.5 17v2a2 2 0 0 1-1.85 1.995L17.5 21h-11a2 2 0 0 1-1.995-1.85L4.5 19v-2a1 1 0 0 1 1.993-.117L6.5 17v2h11v-2a1 1 0 0 1 1-1z" />
          </svg>
          <span className="file-name">
            {file ? file.name : "Click to select a PDF file"}
          </span>
        </label>
      </div>

      {/* UPDATED SUBMIT BUTTON */}
      <button type="submit" disabled={loading} className="submit-btn">
        {loading ? "Uploading..." : "Submit Assignment"}
      </button>

      {loading && (
        <motion.div
          className="loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="spinner"></div>
        </motion.div>
      )}
    </form>
  );
};

export default UploadForm;
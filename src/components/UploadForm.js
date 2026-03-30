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
      alert("Please upload PDF");
      return;
    }

    if (!section) {
      alert("Please select section");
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

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Uploading..." : "Upload the Section in PDF"}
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
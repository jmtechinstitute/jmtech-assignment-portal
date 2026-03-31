import { useRef, useState } from "react";
import { motion } from "framer-motion";
import html2canvas from "html2canvas";

const SuccessScreen = ({ data, onReset }) => {
  const receiptRef = useRef(null);
  const [isDownloading, setIsDownloading] = useState(false);

  // Animation settings
  const containerVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5, staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  // UPDATED: High Quality Screenshot Download Function
  const handleDownload = async () => {
    if (!receiptRef.current) return;
    
    setIsDownloading(true);
    try {
      const canvas = await html2canvas(receiptRef.current, {
        backgroundColor: "#1a012b", // Maintains the dark theme background
        scale: 3, // Increased scale for HD/4K clarity!
        useCORS: true,
        allowTaint: true,
        logging: false,
      });
      
      // Maximum quality PNG export
      const image = canvas.toDataURL("image/png", 1.0); 
      const link = document.createElement("a");
      link.href = image;
      link.download = `${data.name}_Screenshot.png`; 
      link.click();
    } catch (error) {
      console.error("Error capturing screenshot:", error);
      alert("Failed to download screenshot.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <motion.div
      className="success-card"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      ref={receiptRef}
    >
      {/* Glowing Success Icon */}
      <motion.div className="success-icon-wrapper" variants={itemVariants}>
        <svg className="success-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </motion.div>

      <motion.h2 variants={itemVariants} className="success-title">
        Submission Successful!
      </motion.h2>

      {/* Neat Data Table Layout */}
      <motion.div className="details-container" variants={itemVariants}>
        <div className="detail-row">
          <span className="detail-label">Name</span>
          <span className="detail-value">{data.name}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Your ID</span>
          <span className="detail-value">{data.mobile}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Section</span>
          <span className="detail-value highlight-text">{data.section}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Submitted Time</span>
          <span className="detail-value">{data.time}</span>
        </div>
      </motion.div>

      {/* Buttons Layout */}
      <motion.div className="button-group" variants={itemVariants}>
        <button 
          onClick={handleDownload} 
          className="download-btn"
          disabled={isDownloading}
        >
          {isDownloading ? "Generating Image..." : "Download screenshot"}
        </button>

        <button 
          onClick={onReset}
          className="submit-btn"
        >
          Upload Next Section
        </button>
      </motion.div>
    </motion.div>
  );
};

export default SuccessScreen;
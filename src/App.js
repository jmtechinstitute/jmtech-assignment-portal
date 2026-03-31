import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import UploadForm from "./components/UploadForm";
import SuccessScreen from "./components/SuccessScreen";
import "./App.css";

function App() {
  const [submittedData, setSubmittedData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Time-a 1 second (1000ms) ku mathiyachu
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* PRELOADER SECTION */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="preloader"
            exit={{ opacity: 0 }} // Background slow-a fade aagum
            transition={{ duration: 0.8 }}
            style={{ overflow: "hidden" }} // Ring perusaagum pothu screen scroll aagama thadukka
          >
            <motion.div
              className="preloader-spinner"
              animate={{ rotate: 360 }}
              exit={{ scale: 50, opacity: 0, borderWidth: "2px" }} // Ithu thaan antha Portal effect! (Ring zoom aagi veliya pogum)
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
            <motion.h2
              className="preloader-text"
              animate={{ opacity: [0.4, 1, 0.4] }}
              exit={{ opacity: 0, scale: 0.5 }} // Text chinna-thaagi maranjidum
              transition={{ duration: 0.4 }}
            >
              Loading Submission Portal
            </motion.h2>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN APP SECTION */}
      {!isLoading && (
        <motion.div
          className="app"
          initial={{ opacity: 0, scale: 0.8 }} // Ring-kulla irunthu veliya varura mathiri effect
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1>JM TECH</h1>
          <p className="subtitle">Assignment Submission Portal</p>

          {!submittedData ? (
            <UploadForm onSubmit={setSubmittedData} />
          ) : (
            <SuccessScreen
              data={submittedData}
              onReset={() => setSubmittedData(null)}
            />
          )}
        </motion.div>
      )}
    </>
  );
}

export default App;
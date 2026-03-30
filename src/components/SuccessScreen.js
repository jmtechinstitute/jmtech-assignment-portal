import { motion } from "framer-motion";

const SuccessScreen = ({ data, onReset }) => {
  return (
    <motion.div
      className="success"
      initial={{ opacity: 0, y: 60, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6 }}
    >
      <h2>🚀 Submission Successful</h2>

      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Your ID:</strong> {data.mobile}</p>
      <p><strong>Section:</strong> {data.section}</p>
      <p><strong>Submitted Time:</strong> {data.time}</p>

      <button onClick={onReset}>Upload Next Section</button>
    </motion.div>
  );
};

export default SuccessScreen;
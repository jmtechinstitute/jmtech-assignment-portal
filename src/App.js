import { useState } from "react";
import UploadForm from "./components/UploadForm";
import SuccessScreen from "./components/SuccessScreen";
import "./App.css";

function App() {
  const [submittedData, setSubmittedData] = useState(null);

  return (
    <div className="app">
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
    </div>
  );
}

export default App;
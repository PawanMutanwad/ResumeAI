import { createContext, useContext, useEffect, useState } from "react";

const ResumeContext = createContext();

export function ResumeProvider({ children }) {
  const [analysis, setAnalysis] = useState(() => {
    const saved = localStorage.getItem("resume-analysis");
    return saved ? JSON.parse(saved) : null;
  });

  const [fileName, setFileName] = useState(() => {
    return localStorage.getItem("resume-file") || "";
  });

  useEffect(() => {
    if (analysis) {
      localStorage.setItem(
        "resume-analysis",
        JSON.stringify(analysis)
      );
    }
  }, [analysis]);

  useEffect(() => {
    if (fileName) {
      localStorage.setItem(
        "resume-file",
        fileName
      );
    }
  }, [fileName]);

  const clearAnalysis = () => {
    setAnalysis(null);
    setFileName("");

    localStorage.removeItem("resume-analysis");
    localStorage.removeItem("resume-file");
  };

  return (
    <ResumeContext.Provider
      value={{
        analysis,
        setAnalysis,
        fileName,
        setFileName,
        clearAnalysis,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  return useContext(ResumeContext);
}
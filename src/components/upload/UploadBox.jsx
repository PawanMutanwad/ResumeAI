import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UploadCloud, FileText, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { extractPdfText } from "@/utils/pdfExtractor";
import { analyzeResume } from "@/services/resumeApi";
import { useResume } from "@/hooks/useResume";
import LoadingOverlay from "@/components/common/LoadingOverlay";

export default function UploadBox() {
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const { setAnalysis, setFileName } = useResume();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleBrowse = () => {
    inputRef.current?.click();
  };

  const handleFile = (e) => {
    const selected = e.target.files[0];

    if (!selected) return;

    if (selected.type !== "application/pdf") {
      alert("Please upload only PDF files.");
      return;
    }

    setFile(selected);
  };

  const removeFile = () => {
    setFile(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      alert("Please select a resume first.");
      return;
    }

    try {
      setLoading(true);

      // Extract text from PDF
      const resumeText = await extractPdfText(file);

      // Send text to n8n
      const result = await analyzeResume(resumeText);

      // Save globally
      setAnalysis(result);
      setFileName(file.name);

      // Navigate to Dashboard
      navigate("/dashboard");
    } catch (error) {
      console.error(error);

      alert(
        error.message ||
          "Unable to analyze resume."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {loading && <LoadingOverlay />}

      <div className="mt-20 w-full max-w-4xl">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

          <input
            ref={inputRef}
            hidden
            type="file"
            accept=".pdf"
            onChange={handleFile}
          />

          {!file ? (
            <div className="text-center">

              <UploadCloud className="mx-auto h-14 w-14 text-blue-500" />

              <h2 className="mt-6 text-3xl font-bold">
                Upload Resume
              </h2>

              <p className="mt-4 text-slate-400">
                Drag your PDF or browse your computer.
              </p>

              <Button
                className="mt-8"
                onClick={handleBrowse}
              >
                Browse Resume
              </Button>

            </div>
          ) : (
            <div>

              <div className="flex items-center justify-between rounded-2xl border border-slate-700 bg-slate-900 p-6">

                <div className="flex items-center gap-4">

                  <FileText className="h-8 w-8 text-blue-500" />

                  <div>

                    <h3 className="font-semibold">
                      {file.name}
                    </h3>

                    <p className="text-sm text-slate-400">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>

                  </div>

                </div>

                <button onClick={removeFile}>
                  <X className="h-6 w-6 text-red-500 hover:text-red-400 transition" />
                </button>

              </div>

              <Button
                className="mt-8 w-full"
                disabled={loading}
                onClick={handleAnalyze}
              >
                {loading
                  ? "Analyzing Resume..."
                  : "Analyze Resume"}
              </Button>

            </div>
          )}

        </div>
      </div>
    </>
  );
}
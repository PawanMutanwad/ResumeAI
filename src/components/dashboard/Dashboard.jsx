import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import ScoreCard from "./ScoreCard";
import SummaryCard from "./SummaryCard";
import SectionCard from "./SectionCard";
import InterviewCard from "./InterviewCard";

import { useResume } from "@/hooks/useResume";

export default function Dashboard() {
  const navigate = useNavigate();

  const {
    analysis,
    fileName,
  } = useResume();

  if (!analysis) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">

        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">

          <h1 className="text-4xl font-bold">
            No Resume Analysis Found
          </h1>

          <button
            className="mt-8 rounded-xl bg-blue-600 px-6 py-3"
            onClick={() => navigate("/")}
          >
            Upload Resume
          </button>

        </div>

      </div>
    );
  }

  const {
    atsScore,
    overallScore,
    summary,
    strengths,
    weaknesses,
    missingSkills,
    suggestions,
    interviewQuestions,
  } = analysis;

  return (
    <div className="relative min-h-screen overflow-hidden">

      <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-blue-500/20 blur-[150px]" />

      <div className="absolute right-10 bottom-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12">

        <button
          onClick={() => navigate("/")}
          className="mb-8 flex items-center gap-2 text-slate-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <h1 className="text-5xl font-bold">
          Resume Analysis
        </h1>

        <p className="mt-2 text-slate-400">
          {fileName}
        </p>

        <div className="mt-10">

          <ScoreCard
            atsScore={atsScore}
            overallScore={overallScore}
          />

        </div>

        <div className="mt-8">

          <SummaryCard
            summary={summary}
          />

        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">

          <SectionCard
            title="Strengths"
            type="strengths"
            items={strengths}
          />

          <SectionCard
            title="Weaknesses"
            type="weaknesses"
            items={weaknesses}
          />

          <SectionCard
            title="Missing Skills"
            type="missingSkills"
            items={missingSkills}
          />

          <SectionCard
            title="Suggestions"
            type="suggestions"
            items={suggestions}
          />

        </div>

        <div className="mt-8">

          <InterviewCard
            questions={interviewQuestions}
          />

        </div>

      </div>

    </div>
  );
}
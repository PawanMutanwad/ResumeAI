import { motion } from "framer-motion";
import ScoreCircle from "./ScoreCircle";

export default function ScoreCard({
  atsScore,
  overallScore,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
      }}
     className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 p-10 shadow-2xl backdrop-blur-xl"
    >
      <h2 className="mb-10 text-center text-4xl font-bold">
        Resume Score
      </h2>

      <div className="grid gap-10 md:grid-cols-2">

        <ScoreCircle
          value={Number(atsScore)}
          color="#3b82f6"
          label="ATS Score"
        />

        <ScoreCircle
          value={Number(overallScore) * 10}
          color="#22c55e"
          label="Overall Score"
        />

      </div>
    </motion.div>
  );
}


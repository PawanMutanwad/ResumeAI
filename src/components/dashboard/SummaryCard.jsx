import { motion } from "framer-motion";
import { FileText } from "lucide-react";

export default function SummaryCard({ summary }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
    >
      <div className="flex items-center gap-3 mb-5">
        <FileText className="text-blue-400" size={24} />

        <h2 className="text-2xl font-bold">
          Professional Summary
        </h2>
      </div>

      <p className="leading-8 text-slate-300 text-lg">
        {summary}
      </p>
    </motion.div>
  );
}
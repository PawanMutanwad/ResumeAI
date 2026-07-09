import { motion } from "framer-motion";
import {
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Briefcase,
} from "lucide-react";

const iconMap = {
  strengths: <CheckCircle2 className="text-green-400" size={22} />,
  weaknesses: <AlertTriangle className="text-red-400" size={22} />,
  missingSkills: <Briefcase className="text-yellow-400" size={22} />,
  suggestions: <Lightbulb className="text-blue-400" size={22} />,
};

export default function SectionCard({
  title,
  type,
  items = [],
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        {iconMap[type]}

        <h2 className="text-2xl font-bold">
          {title}
        </h2>
      </div>

      <div className="space-y-4">

        {items.length === 0 ? (
          <p className="text-slate-400">
            No data available.
          </p>
        ) : (
          items.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.02,
              }}
              className="rounded-2xl border border-white/5 bg-slate-900/70 p-4 transition"
            >
              {item}
            </motion.div>
          ))
        )}

      </div>
    </motion.div>
  );
}
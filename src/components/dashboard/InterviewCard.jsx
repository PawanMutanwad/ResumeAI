import { motion } from "framer-motion";
import { MessageSquareQuote } from "lucide-react";

export default function InterviewCard({
  questions = [],
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8"
    >
      <div className="flex items-center gap-3 mb-6">
        <MessageSquareQuote
          className="text-purple-400"
          size={24}
        />

        <h2 className="text-2xl font-bold">
          Interview Questions
        </h2>
      </div>

      <div className="space-y-4">

        {questions.length === 0 ? (
          <p className="text-slate-400">
            No interview questions generated.
          </p>
        ) : (
          questions.map((question, index) => (
            <motion.div
              key={index}
              whileHover={{
                scale: 1.02,
              }}
              className="rounded-2xl border border-white/5 bg-slate-900/70 p-5"
            >
              <p className="font-semibold text-blue-400">
                Question {index + 1}
              </p>

              <p className="mt-2 text-slate-300">
                {question}
              </p>
            </motion.div>
          ))
        )}

      </div>
    </motion.div>
  );
}
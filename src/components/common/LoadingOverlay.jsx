import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function LoadingOverlay() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md"
    >
      <div className="text-center">

        <Loader2
          size={60}
          className="mx-auto animate-spin text-blue-500"
        />

        <h2 className="mt-6 text-3xl font-bold">
          AI is analyzing your resume...
        </h2>

        <p className="mt-3 text-slate-400">
          This usually takes 5–10 seconds.
        </p>

      </div>
    </motion.div>
  );
}
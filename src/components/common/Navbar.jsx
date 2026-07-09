import { Button } from "@/components/ui/button";
import { FileText } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/60 backdrop-blur-2xl"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 p-2">

            <FileText className="h-5 w-5 text-white"/>

          </div>

          <div>

            <h1 className="text-xl font-bold">
              ResumeAI
            </h1>

          </div>

        </div>

        <nav className="hidden gap-8 md:flex">

          <a
            href="#features"
            className="text-slate-300 transition hover:text-white"
          >
            Features
          </a>

          <a
            href="#how"
            className="text-slate-300 transition hover:text-white"
          >
            How it Works
          </a>

          <a
            href="#about"
            className="text-slate-300 transition hover:text-white"
          >
            About
          </a>

        </nav>

        <Button
          className="rounded-xl bg-blue-600 px-6 hover:bg-blue-700"
        >
          Analyze Resume
        </Button>

      </div>
    </motion.header>
  );
}
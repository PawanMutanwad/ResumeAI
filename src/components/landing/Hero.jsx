import { motion } from "framer-motion";
import UploadBox from "../upload/UploadBox";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">

      <div className="absolute -left-44 top-10 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[170px]" />

      <div className="absolute -right-44 top-40 h-[500px] w-[500px] rounded-full bg-violet-700/20 blur-[170px]" />

      <div className="relative mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">

        <motion.div
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          className="mb-8 flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2"
        >
          <Sparkles className="h-4 w-4 text-blue-400"/>

          <span className="text-sm text-blue-300">

            AI Powered Resume Intelligence

          </span>

        </motion.div>

        <motion.h1
          initial={{ opacity:0,y:40 }}
          animate={{ opacity:1,y:0 }}
          transition={{ duration:.8 }}
          className="max-w-6xl text-6xl font-black leading-[1.05] md:text-8xl"
        >
          Land Your
          <span className="bg-gradient-to-r from-blue-500 to-violet-500 bg-clip-text text-transparent">

            {" "}Dream Job

          </span>

          <br/>

          With AI

        </motion.h1>

        <motion.p
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:.2 }}
          className="mt-8 max-w-3xl text-lg leading-8 text-slate-400 md:text-xl"
        >
          Upload your resume and receive ATS insights,
          personalized AI feedback,
          skill-gap analysis,
          and interview-ready questions in seconds.
        </motion.p>

        <motion.div
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:.4 }}
          className="mt-10 flex flex-wrap justify-center gap-5"
        >

          <Button
            size="lg"
            className="rounded-xl px-8"
          >
            Analyze Resume
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="rounded-xl border-slate-700 bg-transparent px-8 text-white hover:bg-slate-900"
          >
            View Demo
          </Button>

        </motion.div>

        <UploadBox/>

      </div>

    </section>
  );
}
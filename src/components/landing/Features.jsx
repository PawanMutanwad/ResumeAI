import {
  Brain,
  FileSearch,
  Sparkles,
  MessageSquare,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Resume Analysis",
    desc: "Deep AI analysis of your resume.",
  },
  {
    icon: FileSearch,
    title: "ATS Score",
    desc: "Know whether your resume passes ATS.",
  },
  {
    icon: Sparkles,
    title: "Skill Gap",
    desc: "Find missing skills instantly.",
  },
  {
    icon: MessageSquare,
    title: "Interview Questions",
    desc: "AI-generated personalized interview questions.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <h2 className="text-5xl font-bold">
            Everything You Need
          </h2>

          <p className="mt-5 text-slate-400">
            Powered by AI Agents
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-slate-900 p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500"
              >
                <Icon className="h-10 w-10 text-blue-500" />

                <h3 className="mt-6 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 text-slate-400">
                  {item.desc}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
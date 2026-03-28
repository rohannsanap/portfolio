import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Legal Documentation Assistant",
    description:
      "AI-powered solution that simplifies legal documentation for individuals and small businesses in India by auto-drafting legal documents in plain language.",
    tags: ["JavaScript", "Python", "HTML", "CSS", "AI"],
    github: "https://github.com/rohannsanap/Legal-Documentation-Assistant",
    badgeClass: "text-blue-400 border-blue-400",
    badge: "AI Project",
  },
  {
    title: "Ultron — AI Desktop Assistant",
    description:
      "Intelligent desktop assistant using voice and text commands to automate PC tasks like file management, system settings and app control using NLU.",
    tags: ["React", "Python", "Gemini API", "PyAutoGUI", "SpeechRecognition"],
    github: "https://github.com/rohannsanap/Ultron-AI-Agent-for-Windows",
    badgeClass: "text-purple-400 border-purple-400",
    badge: "AI Agent",
  },
  {
    title: "AIMOS — AI Math Solver",
    description:
      "Multi-LLM math solver that classifies questions, queries multiple AI models and uses a performance hashmap to pick the most trusted model per subdomain.",
    tags: ["Python", "FastAPI", "React", "OpenAI", "Gemini", "Claude"],
    github: "https://github.com/rohannsanap/AIMOS-AI-Maths-Olympaid-Solver",
    badgeClass: "text-green-400 border-green-400",
    badge: "Multi-LLM",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <h2 className="text-3xl font-bold text-white mb-2">Projects</h2>
      <p className="text-neutral-500 mb-12">Things I have built</p>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.title}
            className="border border-neutral-800 rounded-2xl p-6 flex flex-col gap-4 bg-neutral-900/40 hover:border-neutral-600 transition-all duration-200"
          >
            <div className="flex items-center justify-between">
              <span className={"text-xs font-medium px-3 py-1 rounded-full border " + project.badgeClass}>
                {project.badge}
              </span>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="text-neutral-500 hover:text-white transition-colors duration-200"
              >
                <FaGithub size={20} />
              </a>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg mb-2">{project.title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{project.description}</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              {project.tags.map((tag) => (
                <span key={tag} className="text-xs text-neutral-400 bg-neutral-800 px-2 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
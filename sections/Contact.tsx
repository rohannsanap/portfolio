import { MdEmail } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-20">
      <h2 className="text-3xl font-bold text-white mb-2">Get In Touch</h2>
      <p className="text-neutral-500 mb-12">I am open to opportunities, collaborations and conversations</p>
      <div className="grid md:grid-cols-3 gap-6">
        <a
          href="mailto:rohansanap6663@gmail.com"
          className="border border-neutral-800 rounded-2xl p-6 flex items-center gap-4 hover:border-blue-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 group"
        >
          <div className="bg-blue-500/10 p-3 rounded-xl shrink-0">
            <MdEmail size={24} className="text-blue-500" />
          </div>
          <div className="min-w-0">
            <p className="text-neutral-500 text-sm mb-1">Email me at</p>
            <p className="text-white font-medium group-hover:text-blue-400 transition-colors duration-200 truncate">
              rohansanap6663@gmail.com
            </p>
          </div>
        </a>
        <a
          href="https://github.com/rohannsanap"
          target="_blank"
          rel="noreferrer"
          className="border border-neutral-800 rounded-2xl p-6 flex items-center gap-4 hover:border-neutral-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-white/5 transition-all duration-300 group"
        >
          <div className="bg-neutral-800 p-3 rounded-xl shrink-0">
            <FaGithub size={24} className="text-white" />
          </div>
          <div className="min-w-0">
            <p className="text-neutral-500 text-sm mb-1">Find me on</p>
            <p className="text-white font-medium group-hover:text-neutral-300 transition-colors duration-200 truncate">
              github.com/rohannsanap
            </p>
          </div>
        </a>
        <a
          href="https://www.linkedin.com/in/rohannsanap/"
          target="_blank"
          rel="noreferrer"
          className="border border-neutral-800 rounded-2xl p-6 flex items-center gap-4 hover:border-blue-500 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 group"
        >
          <div className="bg-blue-500/10 p-3 rounded-xl shrink-0">
            <FaLinkedin size={24} className="text-blue-500" />
          </div>
          <div className="min-w-0">
            <p className="text-neutral-500 text-sm mb-1">Connect on</p>
            <p className="text-white font-medium group-hover:text-blue-400 transition-colors duration-200 truncate">
              linkedin.com/in/rohannsanap
            </p>
          </div>
        </a>
      </div>
      <p className="text-neutral-600 text-sm mt-12 text-center">
        Built with Next.js and Tailwind CSS by Rohan
      </p>
    </section>
  );
}
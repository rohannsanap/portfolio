import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20">
      <h2 className="text-3xl font-bold text-white mb-2">About Me</h2>
      <p className="text-neutral-500 mb-12">A little about who I am</p>
      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-5">
            <Image
              src="/avatar.jpg"
              alt="Rohan Sanap"
              width={100}
              height={100}
              className="rounded-2xl border border-neutral-800"
            />
            <div>
              <h3 className="text-white text-xl font-bold">Rohan Sanap</h3>
              <p className="text-blue-400 text-sm">Aspiring Software Developer</p>
              <p className="text-neutral-500 text-sm">Pune, India</p>
              <a
                href="https://www.linkedin.com/in/rohannsanap/"
                target="_blank"
                rel="noreferrer"
                className="text-blue-500 text-sm hover:text-blue-400 transition-colors duration-200"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
          <p className="text-neutral-400 text-lg leading-relaxed">
            I am a fresher software developer with a strong foundation in
            computer science fundamentals and web technologies.
          </p>
          <p className="text-neutral-400 text-lg leading-relaxed">
            I enjoy solving problems using DSA and OOP principles, and I am
            currently exploring full stack web development with React and Next.js.
          </p>
          <p className="text-neutral-400 text-lg leading-relaxed">
            I have built AI-powered projects like a Legal Documentation
            Assistant, an AI Desktop Agent and a Multi-LLM Math Solver,
            reflecting my passion for combining AI with real world problems.
          </p>
        </div>
        <div className="border border-neutral-800 rounded-2xl p-6 flex flex-col gap-1 bg-neutral-900/40">
          <div className="flex justify-between items-center py-3 border-b border-neutral-800">
            <span className="text-neutral-500">Status</span>
            <span className="text-green-400 font-medium">Open to work</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-neutral-800">
            <span className="text-neutral-500">Degree</span>
            <span className="text-neutral-300">Computer Science</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-neutral-800">
            <span className="text-neutral-500">Focus</span>
            <span className="text-neutral-300">Full Stack + AI</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-neutral-800">
            <span className="text-neutral-500">Location</span>
            <span className="text-neutral-300">Pune, India</span>
          </div>
          <div className="flex justify-between items-center py-3">
            <span className="text-neutral-500">Projects</span>
            <span className="text-blue-400 font-medium">3 completed</span>
          </div>
        </div>
      </div>
    </section>
  );
}
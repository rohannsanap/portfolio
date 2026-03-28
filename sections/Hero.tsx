export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center gap-5 -mt-6">
      <p className="text-blue-500 text-sm font-medium uppercase tracking-widest">
        Hi, I am
      </p>
      <h1 className="text-6xl font-bold text-white">
        Rohan
      </h1>
      <h2 className="text-2xl font-semibold text-neutral-400">
        Aspiring Software Developer
      </h2>
      <p className="text-neutral-500 max-w-xl text-lg">
        A fresher passionate about building things for the web,
        actively looking for opportunities to grow and contribute.
      </p>

      <div className="flex gap-4 mt-2 items-center flex-wrap">
  <a
    href="#projects"
    className="group relative flex items-center gap-2 px-6 py-3 rounded-lg border border-neutral-700 text-neutral-300 font-medium overflow-hidden transition-all duration-300 hover:border-blue-500 hover:text-blue-400 hover:bg-blue-500/10 active:scale-95"  >
    <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "radial-gradient(circle at center, rgba(59,130,246,0.12), transparent 70%)" }}></span>
    <span className="relative z-10">View Projects</span>
  </a>
  <a
    href="/resume.pdf"
    target="_blank"
    rel="noreferrer"
    className="group relative flex items-center gap-2 px-6 py-3 rounded-lg border border-neutral-700 text-neutral-300 font-medium overflow-hidden transition-all duration-300 hover:border-blue-500 hover:text-white active:scale-95"
    style={{ animation: "float 3s ease-in-out infinite" }}
  >
    <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "radial-gradient(circle at center, rgba(59,130,246,0.12), transparent 70%)" }}></span>
    <span className="relative z-10 w-2 h-2 rounded-full bg-green-400 flex-shrink-0" style={{ animation: "pulse-dot 1.5s ease-in-out infinite" }}></span>
    <span className="relative z-10 font-medium">Resume</span>
  </a>
  <a
    href="#contact"
className="group relative flex items-center gap-2 px-6 py-3 rounded-lg border border-neutral-700 text-neutral-300 font-medium overflow-hidden transition-all duration-300 hover:border-blue-500 hover:text-blue-400 hover:bg-blue-500/10 active:scale-95"  >
    <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: "radial-gradient(circle at center, rgba(59,130,246,0.12), transparent 70%)" }}></span>
    <span className="relative z-10">Contact Me</span>
  </a>
</div>
    </section>
  );
}
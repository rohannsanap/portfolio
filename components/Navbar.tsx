const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-6 sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-sm">
      <span className="text-blue-500 font-bold text-xl">Rohan.</span>
<div className="flex gap-1 text-sm text-neutral-400 font-medium tracking-wide">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="px-4 py-2 rounded-full hover:bg-blue-500/10 hover:text-blue-400 transition-all duration-200"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
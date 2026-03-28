"use client";
import { useState } from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaJava, FaReact, FaGitAlt, FaGithub } from "react-icons/fa";
import { SiNextdotjs, SiMysql, SiPostgresql } from "react-icons/si";
import { BsCodeSlash } from "react-icons/bs";

const skills = [
  {
    name: "HTML",
    icon: FaHtml5,
    color: "#E34F26",
    level: "Intermediate",
    description: "Building semantic and accessible web pages with proper structure.",
    topics: ["Semantic Tags", "Forms", "Accessibility", "SEO Basics"],
  },
  {
    name: "CSS",
    icon: FaCss3Alt,
    color: "#1572B6",
    level: "Intermediate",
    description: "Styling modern web layouts using Flexbox, Grid and responsive design.",
    topics: ["Flexbox", "Grid", "Animations", "Responsive Design"],
  },
  {
    name: "JavaScript",
    icon: FaJs,
    color: "#F7DF1E",
    level: "Intermediate",
    description: "Writing dynamic and interactive web functionality with core JS concepts.",
    topics: ["DOM", "ES6+", "Async/Await", "Fetch API"],
  },
  {
    name: "Java",
    icon: FaJava,
    color: "#007396",
    level: "Intermediate",
    description: "Strong understanding of Java for OOP and DSA problem solving.",
    topics: ["OOP", "Collections", "Exception Handling", "Multithreading"],
  },
  {
    name: "React",
    icon: FaReact,
    color: "#61DAFB",
    level: "Learning",
    description: "Building component-based UIs with hooks, state management and props.",
    topics: ["Components", "Hooks", "Props", "State"],
  },
  {
    name: "Next.js",
    icon: SiNextdotjs,
    color: "#ffffff",
    level: "Learning",
    description: "Developing full stack web apps with SSR, SSG and file-based routing.",
    topics: ["App Router", "SSR", "SSG", "API Routes"],
  },
  {
    name: "MySQL",
    icon: SiMysql,
    color: "#4479A1",
    level: "Intermediate",
    description: "Writing SQL queries, designing schemas and managing relational databases.",
    topics: ["CRUD", "Joins", "Indexes", "Transactions"],
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    color: "#336791",
    level: "Beginner",
    description: "Working with PostgreSQL for advanced relational data and complex queries.",
    topics: ["Queries", "Relations", "Constraints", "Views"],
  },
  {
    name: "DSA",
    icon: BsCodeSlash,
    color: "#3b82f6",
    level: "Intermediate",
    description: "Solving problems using arrays, trees, graphs and dynamic programming.",
    topics: ["Arrays", "Trees", "Graphs", "Dynamic Programming"],
  },
  {
    name: "Git",
    icon: FaGitAlt,
    color: "#F05032",
    level: "Intermediate",
    description: "Version control with branching, merging and managing code history.",
    topics: ["Branching", "Merging", "Commits", "Rebase"],
  },
  {
    name: "GitHub",
    icon: FaGithub,
    color: "#ffffff",
    level: "Intermediate",
    description: "Collaborating on projects, managing repositories and showcasing work.",
    topics: ["Pull Requests", "Issues", "Actions", "Pages"],
  },
];

export default function Skills() {
  const [active, setActive] = useState(skills[0]);
  const Icon = active.icon;

  const levelColor =
    active.level === "Beginner"
      ? "#f59e0b"
      : active.level === "Learning"
      ? "#a855f7"
      : "#22c55e";

  return (
    <section id="skills" className="py-20">
      <h2 className="text-3xl font-bold text-white mb-2">What I Work With</h2>
      <p className="text-neutral-500 mb-12">Click on any skill to learn more</p>

      <div className="grid md:grid-cols-2 gap-8 items-start">

        <div className="border border-neutral-800 rounded-2xl p-8 flex flex-col gap-5 bg-neutral-900/40">
          <div className="flex items-center gap-4">
            <Icon size={52} color={active.color} />
            <div className="flex flex-col gap-1">
              <h3 className="text-white text-2xl font-bold">{active.name}</h3>
              <span
                className="text-xs font-medium px-3 py-1 rounded-full w-fit"
                style={{ color: levelColor, border: "1px solid " + levelColor }}
              >
                {active.level}
              </span>
            </div>
          </div>
          <p className="text-neutral-400 leading-relaxed">{active.description}</p>
          <div className="flex flex-wrap gap-2">
            {(active.topics || []).map((topic) => (
              <span
                key={topic}
                className="text-xs text-neutral-400 border border-neutral-700 px-3 py-1 rounded-full"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {skills.map((skill) => {
            const SkillIcon = skill.icon;
            const isActive = active.name === skill.name;
            return (
              <button
                key={skill.name}
                onClick={() => setActive(skill)}
                className="flex flex-col items-center gap-2 p-3 rounded-xl border transition-all duration-200"
                style={{
                  borderColor: isActive ? skill.color : "#262626",
                  backgroundColor: isActive ? skill.color + "20" : "transparent",
                }}
              >
                <SkillIcon size={30} color={skill.color} />
                <span className="text-neutral-400 text-xs">{skill.name}</span>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
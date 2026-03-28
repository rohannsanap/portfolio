const experience = [
  {
    role: "Corporate Relations Executive",
    org: "Abhivriddhi - Student Training and Development Committee",
    duration: "June 2024 - May 2025",
    points: [
      "Led corporate outreach and coordination for large-scale student development events including mock GDs and PIs.",
      "Played a key role in planning Pune's largest student development summit, managing multiple stakeholders and tight timelines.",
    ],
    color: "text-blue-400 border-blue-400",
  },
  {
    role: "Industry Relations Coordinator",
    org: "Abhivriddhi - Student Training and Development Committee",
    duration: "June 2023 - May 2024",
    points: [
      "Coordinated industry relations and outreach activities for student development programs.",
    ],
    color: "text-purple-400 border-purple-400",
  },
  {
    role: "Extra Curricular Coordinator",
    org: "Event Planning and Execution Committee, VIT Pune",
    duration: "June 2023 - May 2024",
    points: [
      "Coordinated large-scale cultural and technical events ensuring smooth execution and high student engagement.",
      "Assisted in planning schedules, managing on-ground operations and resolving real time issues during events.",
    ],
    color: "text-green-400 border-green-400",
  },
  {
    role: "Public Relations Coordinator",
    org: "ABVP VIT Pune",
    duration: "June 2023 - May 2024",
    points: [
      "Managed public relations and outreach activities for the organization.",
    ],
    color: "text-amber-400 border-amber-400",
  },
];

const education = [
  {
    degree: "B.Tech - Computer Engineering",
    school: "Vishwakarma Institute of Technology, Pune",
    year: "2022 - 2026",
    grade: "CGPA: 8.25",
  },
  {
    degree: "Higher Secondary Certificate (12th)",
    school: "Shri Pramod Patil Junior College, Nashik",
    year: "March 2022",
    grade: "78.17%",
  },
  {
    degree: "CBSE (10th)",
    school: "Preetisudhaji International School, Rahata",
    year: "March 2020",
    grade: "82.80%",
  },
];

const certifications = [
  {
    name: "IBM DevOps and Software Engineering",
    issuer: "Coursera + IBM",
    year: "May 2025",
    color: "text-blue-400",
  },
  {
    name: "AWS Certified Solutions Architect SAA-C03 Prep",
    issuer: "LinkedIn Learning",
    year: "Nov 2025",
    color: "text-amber-400",
  },
  {
    name: "Career Essentials in Generative AI",
    issuer: "Microsoft + LinkedIn",
    year: "Nov 2025",
    color: "text-green-400",
  },
  {
    name: "Data Intelligence",
    issuer: "LinkedIn Learning",
    year: "May 2024",
    color: "text-purple-400",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20">

      <h2 className="text-3xl font-bold text-white mb-2">Experience</h2>
      <p className="text-neutral-500 mb-10">Roles and responsibilities I have taken on</p>
      <div className="flex flex-col gap-6 mb-20">
        {experience.map((item) => (
          <div
            key={item.role}
            className="border border-neutral-800 rounded-2xl p-6 bg-neutral-900/40 flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <span className={"text-xs font-medium px-3 py-1 rounded-full border " + item.color}>
                  {item.role}
                </span>
                <h3 className="text-white font-semibold mt-3">{item.org}</h3>
              </div>
              <span className="text-neutral-500 text-sm">{item.duration}</span>
            </div>
            <ul className="flex flex-col gap-1">
              {item.points.map((point) => (
                <li key={point} className="text-neutral-400 text-sm flex gap-2">
                  <span className="text-blue-500 mt-1">-</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="text-3xl font-bold text-white mb-2">Education</h2>
      <p className="text-neutral-500 mb-10">My academic background</p>
      <div className="flex flex-col gap-4 mb-20">
        {education.map((item) => (
          <div
            key={item.school}
            className="border border-neutral-800 rounded-2xl p-6 bg-neutral-900/40 flex items-center justify-between flex-wrap gap-4"
          >
            <div>
              <h3 className="text-white font-semibold">{item.degree}</h3>
              <p className="text-neutral-500 text-sm">{item.school}</p>
            </div>
            <div className="text-right">
              <p className="text-blue-400 font-medium">{item.grade}</p>
              <p className="text-neutral-500 text-sm">{item.year}</p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="text-3xl font-bold text-white mb-2">Certifications</h2>
      <p className="text-neutral-500 mb-10">Courses and certifications I have completed</p>
      <div className="grid md:grid-cols-2 gap-4">
        {certifications.map((item) => (
          <div
            key={item.name}
            className="border border-neutral-800 rounded-2xl p-5 bg-neutral-900/40 flex items-center justify-between gap-4"
          >
            <div>
              <h3 className={"font-medium " + item.color}>{item.name}</h3>
              <p className="text-neutral-500 text-sm">{item.issuer}</p>
            </div>
            <span className="text-neutral-500 text-sm whitespace-nowrap">{item.year}</span>
          </div>
        ))}
      </div>

    </section>
  );
}
export default function Skills() {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "C",
    "C++",
    "Python",
    "Git",
    "GitHub",
  ];

  return (
    <section
      id="skills"
      className="py-20 bg-gray-100"
    >
      <h2 className="text-4xl font-bold text-center text-blue-600">
        Skills
      </h2>

      <div className="flex flex-wrap justify-center gap-4 mt-10 px-6">
        {skills.map((skill) => (
          <span
            key={skill}
            className="bg-blue-600 text-white px-5 py-2 rounded-full"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
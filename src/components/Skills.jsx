export default function Skills() {
  const skills = ["HTML", "CSS", "JavaScript", "React", "Java", "Python", "C","SQL","Bootstrap","Node.js"];

  return (
    <section id="skills" className="py-24 px-6 bg-white">
      <h2 className="text-3xl font-bold text-center">Skills</h2>

      <div className="flex flex-wrap justify-center gap-4 mt-8">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-black text-white px-4 py-2 rounded-full text-sm"
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}
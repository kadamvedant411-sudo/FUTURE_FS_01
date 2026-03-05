export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-gradient-to-b from-slate-50 to-white"
    >
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Projects
      </h2>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8 mt-14 max-w-6xl mx-auto">
        
        {/* Project 1 */}
        <div className="group p-6 rounded-2xl shadow-lg bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <h3 className="text-xl font-bold group-hover:text-blue-600 transition">
            AI Mock Interview App
          </h3>
          <p className="text-gray-600 mt-2">
            Role-based interview practice platform using AI with real-time feedback.
          </p>
        </div>

        {/* Project 2 */}
        <div className="group p-6 rounded-2xl shadow-lg bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
          <h3 className="text-xl font-bold group-hover:text-purple-600 transition">
            Portfolio Website
          </h3>
          <p className="text-gray-600 mt-2">
            Personal responsive portfolio built with React and Tailwind CSS.
          </p>
        </div>

        {/* ✅ NEW Project — Farmer's Friend */}
        <div className="group p-6 rounded-2xl shadow-lg bg-white hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-green-100">
          <h3 className="text-xl font-bold group-hover:text-green-600 transition">
            Farmer's Friend 🌱
          </h3>
          <p className="text-gray-600 mt-2">
            AI-based crop and fertilizer recommendation system that helps farmers
            choose the best crop and nutrients based on soil and environmental data.
          </p>
        </div>

      </div>
    </section>
  );
}
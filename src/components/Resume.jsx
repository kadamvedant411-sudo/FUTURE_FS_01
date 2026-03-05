export default function Resume() {
  return (
    <section id="resume" className="py-24 px-6 bg-gray-200">
      <h2 className="text-4xl font-bold mb-6">My Resume</h2>

      <p className="text-gray-600 mb-8 max-w-xl mx-auto">
        You can view or download my resume to learn more about my skills,
        projects, and experience in software development.
      </p>

      <div className="flex justify-center gap-6">
        
        {/* View Resume */}
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
        >
          View Resume
        </a>

        {/* Download Resume */}
        <a
          href="/resume.pdf"
          download
          className="px-6 py-3 bg-gray-800 text-white rounded-xl shadow hover:bg-gray-900 transition"
        >
          Download Resume
        </a>

      </div>
    </section>
  );
}
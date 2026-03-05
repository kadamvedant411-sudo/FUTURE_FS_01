export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-br from-slate-900 via-black to-slate-900 text-white"
    >
      <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
        Hi, I'm{" "}
        <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Vedant Kadam
        </span>{" "}
        👋
      </h1>

      <p className="mt-6 text-gray-300 max-w-2xl text-lg">
        Aspiring Software Development Engineer passionate about building
        scalable web applications and solving real-world problems.
      </p>

      {/* Tech stack */}
      <p className="mt-3 text-sm text-gray-400">
        HTML • CSS • Java • Python • React
      </p>

      <div className="mt-10 flex gap-5 flex-wrap justify-center">
        <a
          href="#projects"
          className="bg-blue-500 hover:bg-blue-600 px-7 py-3 rounded-xl font-semibold transition transform hover:scale-105"
        >
          View Projects
        </a>

        <a
          href="#resume"
          className="border border-gray-400 hover:border-white px-7 py-3 rounded-xl font-semibold transition transform hover:scale-105"
        >
          View Resume
        </a>

        <a
          href="#contact"
          className="border border-gray-400 hover:border-white px-7 py-3 rounded-xl font-semibold transition transform hover:scale-105"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
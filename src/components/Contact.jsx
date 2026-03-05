export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-slate-900 text-white">
      <h2 className="text-3xl font-bold text-center">Contact Me</h2>

      <form className="max-w-xl mx-auto mt-8 space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 rounded-lg"
          required
        />

        <textarea
          placeholder="Your Message"
          rows="4"
          className="w-full border p-3 rounded-lg"
          required
        />

        <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition">
          Send Message
        </button>
      </form>
    </section>
  );
}
export default function Hero() {
  return (
    <section className="min-h-screen bg-gray-100 flex flex-col justify-center items-center text-center px-6">
      <h1 className="text-5xl font-bold text-blue-600">
        Hi, I'm Jolsna 👋
      </h1>

      <p className="mt-6 text-xl text-gray-700">
        Computer Science Student | Aspiring Software Developer
      </p>

      <a
        href="#projects"
        className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
      >
        View My Projects
      </a>
    </section>
  );
}
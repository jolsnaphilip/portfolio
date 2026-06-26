export default function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-5 flex justify-between items-center">
      <h1 className="text-2xl font-bold">
        Jolsna Philip
      </h1>

      <div className="space-x-6">
        <a href="#about" className="hover:text-blue-400">
          About
        </a>

        <a href="#skills" className="hover:text-blue-400">
          Skills
        </a>

        <a href="#projects" className="hover:text-blue-400">
          Projects
        </a>

        <a href="#contact" className="hover:text-blue-400">
          Contact
        </a>
      </div>
    </nav>
  );
}
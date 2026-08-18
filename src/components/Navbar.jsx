function Navbar() {
  return (
    <header className="bg-blue-900 text-white p-4">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <h1 className="text-xl font-bold">BuildRight Construction</h1>
        <nav className="hidden md:flex gap-6">
          <a href="#about" className="hover:text-yellow-400">About</a>
          <a href="#services" className="hover:text-yellow-400">Services</a>
          <a href="#projects" className="hover:text-yellow-400">Projects</a>
          <a href="#testimonials" className="hover:text-yellow-400">Testimonials</a>
          <a href="#contact" className="hover:text-yellow-400">Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

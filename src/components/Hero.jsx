function Hero() {
  return (
    <section
      id="home"
      className="h-screen bg-cover bg-center flex flex-col items-center justify-center text-center text-white"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="bg-black/50 p-8 rounded">
        <h2 className="text-4xl font-bold mb-4">Building Your Future, One Project at a Time</h2>
        <p className="mb-6">We provide quality construction services for homes and businesses.</p>
        <a href="#contact" className="bg-yellow-500 text-black px-6 py-2 rounded font-semibold">
          Get a Quote
        </a>
      </div>
    </section>
  );
}

export default Hero;

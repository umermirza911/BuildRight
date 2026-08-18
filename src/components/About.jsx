function About() {
  return (
    <section id="about" className="p-10 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">About Us</h2>
      <div className="flex flex-col md:flex-row gap-6 items-center">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80"
          alt="Construction team"
          className="w-full md:w-1/2 rounded"
        />
        <p className="text-gray-700">
          We are a construction company with 25 years of experience building homes,
          offices, and public projects. Our team works hard to deliver quality work
          on time and within budget.
        </p>
      </div>
    </section>
  );
}

export default About;

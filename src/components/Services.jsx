const services = [
  { title: "Residential Construction", text: "Building quality homes for families." },
  { title: "Commercial Construction", text: "Offices, shops, and business buildings." },
  { title: "Renovation", text: "Upgrading and repairing existing buildings." },
];

function Services() {
  return (
    <section id="services" className="bg-gray-100 p-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.title} className="bg-white p-6 rounded shadow">
              <h3 className="font-bold text-lg mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;

const testimonials = [
  { name: "James Carter", text: "Great work, finished on time and looked amazing." },
  { name: "Linda Morgan", text: "Very professional team, would hire again." },
  { name: "David Reyes", text: "Fair pricing and good communication." },
];

function Testimonials() {
  return (
    <section id="testimonials" className="bg-gray-100 p-10">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Testimonials</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white p-6 rounded shadow">
              <p className="text-gray-600 mb-3">"{t.text}"</p>
              <p className="font-semibold">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;

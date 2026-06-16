function WhyChooseUs() {
  const features = [
    "Expert Trainers",
    "Live Projects",
    "Placement Support",
    "Industry Certifications",
    "Flexible Timings",
    "Small Batches",
  ];

  return (
    <section className="py-20 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-12">
        Why Choose IANT Jodhpur?
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg"
          >
            <h3 className="text-xl font-semibold">
              {item}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChooseUs;
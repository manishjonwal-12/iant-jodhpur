function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-900 to-blue-600 text-white min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-8">
        <h1 className="text-6xl font-bold leading-tight mb-6">
          Transform Your Career
          <br />
          With Industry Ready IT Skills
        </h1>

        <p className="text-xl mb-8 max-w-2xl">
          Learn AI, Cyber Security, Data Science,
          Full Stack Development and get placement support.
        </p>

        <div className="flex gap-4">
          <button className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold">
            Apply Now
          </button>

          <button className="border border-white px-8 py-3 rounded-lg">
            Call Now
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
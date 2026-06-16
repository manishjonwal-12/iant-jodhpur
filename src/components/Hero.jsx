function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center text-white"
      style={{
        backgroundImage: "url('/Images/hero-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">

        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Build Your Future With IT Skills
        </h1>

        <p className="text-lg md:text-2xl max-w-3xl mx-auto mb-10">
          Learn Full Stack Development, Data Science,
          Cyber Security, Artificial Intelligence and
          become industry ready with placement support.
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center mb-12">
          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-lg text-lg font-semibold">
            Apply Now
          </button>

          <button className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-lg text-lg font-semibold">
            Call Now
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
            <h2 className="text-4xl font-bold text-blue-400">
              5000+
            </h2>
            <p>Students Trained</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
            <h2 className="text-4xl font-bold text-blue-400">
              95%
            </h2>
            <p>Placement Assistance</p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6">
            <h2 className="text-4xl font-bold text-blue-400">
              100+
            </h2>
            <p>Hiring Partners</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;
function About() {
  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-5xl font-bold text-center mb-6">
          About IANT Jodhpur
        </h1>

        <p className="text-center text-gray-600 max-w-3xl mx-auto mb-16">
          IANT Jodhpur is a leading IT training institute dedicated to
          empowering students with industry-ready skills in technology,
          programming, cybersecurity, artificial intelligence, and data science.
        </p>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold text-blue-600 mb-4">
              Our Mission
            </h2>
            <p className="text-gray-600">
              To provide quality IT education and help students build
              successful careers through practical training and placement support.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold text-blue-600 mb-4">
              Our Vision
            </h2>
            <p className="text-gray-600">
              To become the most trusted IT training institute in Rajasthan
              by delivering world-class technical education.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div>
          <h2 className="text-4xl font-bold text-center mb-10">
            Why Choose IANT Jodhpur?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-3">
                Expert Trainers
              </h3>
              <p>
                Learn from experienced industry professionals.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-3">
                Live Projects
              </h3>
              <p>
                Gain practical experience with real-world projects.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-3">
                Placement Support
              </h3>
              <p>
                Dedicated career guidance and placement assistance.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default About;
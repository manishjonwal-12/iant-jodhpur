
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-gradient-to-r from-[#0f172a] via-[#1e40af] to-[#2563eb] text-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}
          <div>

            <span className="inline-block bg-blue-500/20 border border-blue-300 px-5 py-2 rounded-full text-blue-100 font-medium">
              🚀 India's Trusted IT Training Institute
            </span>

            <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight mt-6">
              Build Your Future
              <br />
              <span className="text-cyan-300">
                With IT Skills
              </span>
            </h1>

            <p className="text-lg text-gray-200 mt-8 leading-8 max-w-xl">
              Learn Full Stack Development, Data Science,
              Artificial Intelligence, Cyber Security,
              Python Programming and become industry ready
              with practical training and placement support.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">

              <Link
                to="/contact"
                className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold hover:scale-105 transition duration-300"
              >
                Apply Now
              </Link>

              <a
                href="tel:+918233737609"
                className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-700 transition duration-300"
              >
                Call Now
              </a>

            </div>

            {/* Quick Features */}

            <div className="grid grid-cols-2 gap-4 mt-12">

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/20">
                <h3 className="text-2xl font-bold">
                  🎓 5000+
                </h3>

                <p className="text-gray-300 mt-2">
                  Students Trained
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/20">
                <h3 className="text-2xl font-bold">
                  💼 95%
                </h3>

                <p className="text-gray-300 mt-2">
                  Placement Support
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/20">
                <h3 className="text-2xl font-bold">
                  🏢 100+
                </h3>

                <p className="text-gray-300 mt-2">
                  Hiring Partners
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-5 border border-white/20">
                <h3 className="text-2xl font-bold">
                  ⭐ 4.9
                </h3>

                <p className="text-gray-300 mt-2">
                  Student Rating
                </p>
              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="relative">

            <div className="absolute -top-6 -left-6 w-full h-full bg-cyan-400 rounded-3xl blur-3xl opacity-30"></div>

            <img
              src="/Images/hero-bg.jpeg"
              alt="IANT Jodhpur"
              className="relative rounded-3xl shadow-2xl border-4 border-white"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;


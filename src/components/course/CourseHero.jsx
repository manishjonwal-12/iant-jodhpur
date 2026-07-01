import { Link } from "react-router-dom";

function CourseHero({
  title,
  subtitle,
  duration,
  mode,
  image,
}) {
  return (
    <section className="bg-gradient-to-r from-[#0f172a] via-[#1e3a8a] to-[#2563eb] overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-2 items-center gap-16">

          {/* Left */}

          <div>

            <span className="inline-block bg-blue-500/20 border border-blue-400 text-blue-200 px-5 py-2 rounded-full mb-6">
              🚀 Professional IT Training
            </span>

            <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight">
              {title}
            </h1>

            <p className="text-gray-200 text-xl mt-8 leading-9">
              {subtitle}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-10">

              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20">
                <h2 className="text-3xl font-bold text-white">
                  📅 {duration}
                </h2>

                <p className="text-gray-300 mt-2">
                  Course Duration
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-xl p-5 border border-white/20">
                <h2 className="text-3xl font-bold text-white">
                  💻 {mode}
                </h2>

                <p className="text-gray-300 mt-2">
                  Learning Mode
                </p>
              </div>

            </div>

            <div className="flex flex-wrap gap-4 mt-10">

              <Link
                to="/contact"
                className="bg-white text-blue-700 px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
              >
                Apply Now
              </Link>

              <button className="border border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-blue-700 transition">
                Download Brochure
              </button>

            </div>

            <div className="flex gap-8 mt-12 text-white">

              <div>
                <h2 className="text-4xl font-bold">5000+</h2>
                <p className="text-gray-300">Students</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">95%</h2>
                <p className="text-gray-300">Placement</p>
              </div>

              <div>
                <h2 className="text-4xl font-bold">100+</h2>
                <p className="text-gray-300">Hiring Partners</p>
              </div>

            </div>

          </div>

          {/* Right */}

          <div className="relative">

            <div className="absolute -top-6 -left-6 w-full h-full bg-blue-400 rounded-3xl blur-3xl opacity-30"></div>

            <img
              src={image}
              alt="Course"
              className="relative rounded-3xl shadow-2xl border-4 border-white"
            />

          </div>

        </div>

      </div>

    </section>
  );
}

export default CourseHero;
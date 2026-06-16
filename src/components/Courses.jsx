function Courses() {
  const courses = [
    "Full Stack Development",
    "Data Science",
    "Cyber Security",
    "Python Programming",
    "AI & Machine Learning",
    "Ethical Hacking",
  ];

  return (
    <section className="py-20 px-8">
      <h2 className="text-4xl font-bold text-center mb-12">
        Popular Courses
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {courses.map((course, index) => (
          <div
            key={index}
            className="p-6 rounded-xl shadow-lg border"
          >
            <h3 className="text-2xl font-semibold mb-4">
              {course}
            </h3>

            <p className="text-gray-600 mb-4">
              Industry-ready training with practical projects.
            </p>

            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              Learn More
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Courses;
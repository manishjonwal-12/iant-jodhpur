function Courses() {
  const courses = [
    {
      title: "Full Stack Development",
      duration: "6 Months",
      description:
        "Learn HTML, CSS, JavaScript, React, Node.js and build real-world projects.",
    },
    {
      title: "Data Science",
      duration: "6 Months",
      description:
        "Master Python, Data Analysis, Machine Learning and AI concepts.",
    },
    {
      title: "Cyber Security",
      duration: "4 Months",
      description:
        "Learn Ethical Hacking, Network Security and Vulnerability Assessment.",
    },
    {
      title: "Python Programming",
      duration: "3 Months",
      description:
        "Build strong programming fundamentals with Python and projects.",
    },
    {
      title: "AI & Machine Learning",
      duration: "6 Months",
      description:
        "Learn AI models, ML algorithms and practical applications.",
    },
    {
      title: "Ethical Hacking",
      duration: "4 Months",
      description:
        "Hands-on penetration testing and cybersecurity training.",
    },
  ];

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4">
          Popular Courses
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Industry-focused training programs designed to help you build
          a successful career in IT.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white border rounded-2xl p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-3 text-blue-600">
                {course.title}
              </h3>

              <p className="font-medium mb-2">
                Duration: {course.duration}
              </p>

              <p className="text-gray-600 mb-5">
                {course.description}
              </p>

              <ul className="space-y-2 mb-6">
                <li>✅ Live Projects</li>
                <li>✅ Placement Support</li>
                <li>✅ Industry Certification</li>
              </ul>

              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Courses;
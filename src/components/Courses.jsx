import { Link } from "react-router-dom";

function Courses() {
  const courses = [
    {
      title: "Full Stack Development",
      duration: "6 Months",
      description:
        "Learn HTML, CSS, JavaScript, React, Node.js, Express.js, MongoDB and build real-world projects.",
      link: "/courses/full-stack",
    },
    {
      title: "Data Science",
      duration: "6 Months",
      description:
        "Master Python, Data Analysis, Machine Learning, Deep Learning and AI concepts.",
      link: "/courses/data-science",
    },
    {
      title: "Cyber Security",
      duration: "4 Months",
      description:
        "Learn Ethical Hacking, Network Security, Penetration Testing and Cyber Defence.",
      link: "/courses/cyber-security",
    },
    {
      title: "Python Programming",
      duration: "3 Months",
      description:
        "Build strong programming fundamentals using Python with practical projects.",
      link: "/courses/python",
    },
    {
      title: "AI & Machine Learning",
      duration: "6 Months",
      description:
        "Learn Artificial Intelligence, Machine Learning and real-world AI applications.",
      link: "/courses/ai-ml",
    },
    {
      title: "Digital Marketing",
      duration: "4 Months",
      description:
        "Master SEO, Google Ads, Social Media Marketing and Branding strategies.",
      link: "/courses/digital-marketing",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-blue-700">
            Our Popular Courses
          </h2>

          <p className="text-gray-600 mt-4 text-lg max-w-3xl mx-auto">
            Industry-oriented IT courses designed to help students build
            successful careers with practical training and placement support.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {courses.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-7 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-blue-600 mb-4">
                {course.title}
              </h3>

              <p className="font-semibold mb-3">
                📅 Duration : {course.duration}
              </p>

              <p className="text-gray-600 mb-5">
                {course.description}
              </p>

              <ul className="space-y-2 mb-6 text-gray-700">
                <li>✅ Live Projects</li>
                <li>✅ Placement Assistance</li>
                <li>✅ Industry Certification</li>
                <li>✅ Interview Preparation</li>
              </ul>

              <Link
                to={course.link}
                className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-xl font-semibold transition"
              >
                Learn More
              </Link>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Courses;
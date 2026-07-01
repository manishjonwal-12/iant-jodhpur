function CourseProjects() {
  const projects = [
    {
      title: "Netflix Clone",
      tech: "React • Firebase • TMDB API",
    },
    {
      title: "Amazon Clone",
      tech: "React • Node • MongoDB",
    },
    {
      title: "Flipkart Clone",
      tech: "React • Express • MongoDB",
    },
    {
      title: "E-Commerce Website",
      tech: "MERN Stack",
    },
    {
      title: "Hospital Management System",
      tech: "Node • MongoDB",
    },
    {
      title: "Student Management System",
      tech: "React • Firebase",
    },
    {
      title: "Food Delivery App",
      tech: "React • Node.js",
    },
    {
      title: "Banking Management System",
      tech: "MERN Stack",
    },
    {
      title: "Chat Application",
      tech: "Socket.IO • Node.js",
    },
    {
      title: "Job Portal",
      tech: "React • Express",
    },
    {
      title: "Hotel Booking Website",
      tech: "React • MongoDB",
    },
    {
      title: "Weather Forecast App",
      tech: "OpenWeather API",
    },
    {
      title: "QR Code Generator",
      tech: "JavaScript",
    },
    {
      title: "Portfolio Website",
      tech: "HTML • CSS • JS",
    },
    {
      title: "Admin Dashboard",
      tech: "React • Chart.js",
    },
    {
      title: "Expense Tracker",
      tech: "React",
    },
    {
      title: "AI Chatbot",
      tech: "OpenAI API",
    },
    {
      title: "Blog Website",
      tech: "MERN Stack",
    },
    {
      title: "Attendance System",
      tech: "Node • MongoDB",
    },
    {
      title: "Online Examination System",
      tech: "React • Express",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold">
            Live Industry Projects
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Work on real-world projects that strengthen your portfolio and prepare you for software development roles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="text-4xl mb-4">💻</div>

              <h3 className="text-xl font-bold text-blue-700 mb-3">
                {project.title}
              </h3>

              <p className="text-gray-600">
                {project.tech}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default CourseProjects;
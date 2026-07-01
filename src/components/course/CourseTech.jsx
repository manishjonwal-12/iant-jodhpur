function CourseTech() {
  const technologies = [
    "HTML5",
    "CSS3",
    "JavaScript (ES6+)",
    "TypeScript",
    "Bootstrap 5",
    "Tailwind CSS",
    "Material UI",
    "React JS",
    "Redux Toolkit",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "Firebase",
    "REST API",
    "JWT Authentication",
    "OAuth Login",
    "Git",
    "GitHub",
    "Postman",
    "VS Code",
    "NPM",
    "Vite",
    "Webpack Basics",
    "Responsive Web Design",
    "AJAX",
    "JSON",
    "Axios",
    "Socket.IO",
    "Cloudinary",
    "Razorpay Payment Gateway",
    "EmailJS",
    "Google Maps API",
    "Chart.js",
    "Deployment (Vercel)",
    "Deployment (Netlify)",
    "Domain & Hosting",
    "SEO Basics",
    "GitHub Portfolio",
    "Resume Building",
    "Interview Preparation",
    "DSA Basics",
    "Live Projects",
    "Agile Workflow",
    "Debugging",
    "Code Optimization",
    "Project Deployment",
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold">
            Technologies You'll Master
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Learn the latest industry-standard technologies, frameworks and tools
            used by top software companies to build modern web applications.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">

          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 p-5 text-center border"
            >
              <h3 className="font-semibold text-blue-700">
                {tech}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default CourseTech;
function CourseCurriculum() {
  const modules = [
    {
      title: "Module 1",
      topic: "HTML5 & CSS3 Fundamentals",
      points: [
        "HTML Structure",
        "Forms",
        "Tables",
        "CSS Flexbox",
        "CSS Grid",
        "Responsive Design",
      ],
    },
    {
      title: "Module 2",
      topic: "JavaScript (ES6+)",
      points: [
        "Variables",
        "Functions",
        "DOM",
        "Events",
        "Promises",
        "Async Await",
      ],
    },
    {
      title: "Module 3",
      topic: "Frontend Development",
      points: [
        "Bootstrap",
        "Tailwind CSS",
        "React JS",
        "Redux",
        "Next.js",
      ],
    },
    {
      title: "Module 4",
      topic: "Backend Development",
      points: [
        "Node.js",
        "Express.js",
        "REST APIs",
        "Authentication",
        "JWT",
      ],
    },
    {
      title: "Module 5",
      topic: "Database",
      points: [
        "MongoDB",
        "MySQL",
        "Firebase",
        "CRUD Operations",
      ],
    },
    {
      title: "Module 6",
      topic: "Developer Tools",
      points: [
        "Git",
        "GitHub",
        "VS Code",
        "Postman",
        "NPM",
      ],
    },
    {
      title: "Module 7",
      topic: "Advanced Concepts",
      points: [
        "Socket.IO",
        "Cloudinary",
        "EmailJS",
        "Payment Gateway",
      ],
    },
    {
      title: "Module 8",
      topic: "Deployment",
      points: [
        "Netlify",
        "Vercel",
        "Domain",
        "Hosting",
        "SEO Basics",
      ],
    },
    {
      title: "Module 9",
      topic: "Projects",
      points: [
        "Netflix Clone",
        "Amazon Clone",
        "E-Commerce",
        "Hospital Management",
      ],
    },
    {
      title: "Module 10",
      topic: "Placement Preparation",
      points: [
        "Resume Building",
        "DSA Basics",
        "Aptitude",
        "HR Interview",
        "Mock Interview",
      ],
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold">
            Course Curriculum
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Our industry-focused curriculum covers everything from basics to
            advanced Full Stack Development with practical implementation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {modules.map((module, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition duration-300"
            >
              <h3 className="text-xl font-bold text-blue-600">
                {module.title}
              </h3>

              <h4 className="text-2xl font-semibold mt-2 mb-4">
                {module.topic}
              </h4>

              <ul className="space-y-2">
                {module.points.map((point, i) => (
                  <li key={i}>✅ {point}</li>
                ))}
              </ul>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default CourseCurriculum;
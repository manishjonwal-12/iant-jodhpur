function Placements() {
  const placements = [
    {
      name: "Manish Jonwal",
      course: "Full Stack Development",
      company: "TCS",
      package: "5 LPA",
      image:  "/Images/placements/student1.jpeg",
    },
    {
      name: "Khushi Khinchi",
      course: "Data Science",
      company: "Infosys",
      package: "5 LPA",
      image: "/Images/placements/student2.jpeg",
    },
    {
      name: "Vanshika Sharma",
      course: "Cyber Security",
      company: "Wipro",
      package: "4 LPA",
      image: "/Images/placements/student3.jpeg",
    },
    {
      name: "Anshika Verma",
      course: "AI & Machine Learning",
      company: "HCL",
      package: "6 LPA",
      image: "/Images/placements/student4.jpeg",
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-4">
          Our Placements
        </h2>

        <p className="text-center text-gray-600 mb-12">
          Our students are successfully placed in leading IT companies.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {placements.map((student, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={student.image}
                alt={student.name}
                className="w-full h-64 object-cover"
              />

              <div className="p-5">
                <h3 className="text-xl font-bold mb-2">
                  {student.name}
                </h3>

                <p className="text-gray-600 mb-2">
                  {student.course}
                </p>

                <p className="text-blue-600 font-semibold">
                  {student.company}
                </p>

                <p className="text-green-600 font-bold text-lg">
                  {student.package}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-20">
          <div className="bg-blue-600 text-white p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold">5000+</h3>
            <p>Students Trained</p>
          </div>

          <div className="bg-green-600 text-white p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold">95%</h3>
            <p>Placement Assistance</p>
          </div>

          <div className="bg-purple-600 text-white p-8 rounded-2xl text-center">
            <h3 className="text-4xl font-bold">100+</h3>
            <p>Hiring Partners</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Placements;
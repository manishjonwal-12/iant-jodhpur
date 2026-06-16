function Placements() {
  const students = [
    {
      name: "Rahul Sharma",
      company: "TCS",
      package: "4.5 LPA",
    },
    {
      name: "Mohit Singh",
      company: "Infosys",
      package: "5 LPA",
    },
    {
      name: "Pooja Verma",
      company: "Wipro",
      package: "4 LPA",
    },
  ];

  return (
    <section className="py-20">
      <h2 className="text-4xl font-bold text-center mb-12">
        Recent Placements
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 px-6">
        {students.map((student, index) => (
          <div
            key={index}
            className="border p-6 rounded-xl shadow-md"
          >
            <h3 className="text-2xl font-bold">
              {student.name}
            </h3>

            <p>{student.company}</p>

            <p className="text-blue-600 font-semibold">
              {student.package}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Placements;
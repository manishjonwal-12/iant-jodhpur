import {
  Users,
  BriefcaseBusiness,
  Building2,
  Award,
} from "lucide-react";

function Stats() {
  const stats = [
    {
      icon: <Users size={42} />,
      number: "5000+",
      title: "Students Trained",
      desc: "Skilled professionals trained across various IT domains.",
    },
    {
      icon: <BriefcaseBusiness size={42} />,
      number: "95%",
      title: "Placement Support",
      desc: "Career guidance with interview preparation and assistance.",
    },
    {
      icon: <Building2 size={42} />,
      number: "100+",
      title: "Hiring Partners",
      desc: "Leading companies hiring our trained students.",
    },
    {
      icon: <Award size={42} />,
      number: "15+",
      title: "Years of Excellence",
      desc: "Trusted institute delivering quality IT education.",
    },
  ];

  return (
    <section className="bg-slate-50 py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            WHY CHOOSE IANT
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Trusted By Thousands Of Students
          </h2>

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto text-lg">
            Our practical training, experienced mentors and placement support
            have helped thousands of students build successful IT careers.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 p-8 border border-gray-100"
            >

              <div className="w-20 h-20 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-6">
                {item.icon}
              </div>

              <h3 className="text-5xl font-extrabold text-slate-800">
                {item.number}
              </h3>

              <h4 className="text-xl font-bold mt-4">
                {item.title}
              </h4>

              <p className="text-gray-500 mt-4 leading-7">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Stats;
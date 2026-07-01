
import {
  GraduationCap,
  Laptop,
  BriefcaseBusiness,
  BadgeCheck,
  Users,
  Clock,
  BookOpen,
  ShieldCheck,
} from "lucide-react";

function WhyChooseUs() {
  const features = [
    {
      icon: <GraduationCap size={42} />,
      title: "Expert Trainers",
      desc: "Learn from experienced industry professionals with practical knowledge.",
    },
    {
      icon: <Laptop size={42} />,
      title: "100% Practical Training",
      desc: "Hands-on learning with live coding sessions and real projects.",
    },
    {
      icon: <BriefcaseBusiness size={42} />,
      title: "Placement Assistance",
      desc: "Resume building, mock interviews and placement support.",
    },
    {
      icon: <BadgeCheck size={42} />,
      title: "Industry Certification",
      desc: "Receive recognized certification after successful course completion.",
    },
    {
      icon: <Users size={42} />,
      title: "Small Batch Size",
      desc: "Personal attention with interactive classroom training.",
    },
    {
      icon: <Clock size={42} />,
      title: "Flexible Timings",
      desc: "Morning, evening and weekend batches available.",
    },
    {
      icon: <BookOpen size={42} />,
      title: "Updated Curriculum",
      desc: "Latest technologies and industry-oriented course content.",
    },
    {
      icon: <ShieldCheck size={42} />,
      title: "Career Guidance",
      desc: "Complete support from admission to placement and career growth.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-100">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16">

          <span className="text-blue-600 font-semibold uppercase tracking-widest">
            WHY CHOOSE IANT
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Why Students Choose IANT Jodhpur
          </h2>

          <p className="text-gray-500 mt-5 max-w-3xl mx-auto text-lg">
            We focus on practical learning, industry-ready skills and career
            development to help students achieve success in the IT industry.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-gray-100 p-8"
            >

              <div className="w-20 h-20 rounded-2xl bg-blue-600 text-white flex items-center justify-center mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-500 leading-7">
                {item.desc}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;

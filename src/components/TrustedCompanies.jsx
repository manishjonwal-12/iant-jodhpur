function TrustedCompanies() {
  const companies = [
    "Microsoft",
    "Google",
    "Infosys",
    "TCS",
    "Accenture",
    "IBM",
    "Capgemini",
    "Wipro",
    "HCL",
    "Cognizant",
    "Oracle",
    "Tech Mahindra",
  ];

  return (
    <section className="bg-white py-16 border-y">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-10">

          <p className="text-blue-600 font-semibold uppercase tracking-widest">
            Trusted Hiring Partners
          </p>

          <h2 className="text-4xl font-bold mt-3">
            Our Students Get Opportunities In Top Companies
          </h2>

        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {companies.map((company, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 p-6 flex items-center justify-center"
            >
              <h3 className="text-lg font-bold text-gray-700">
                {company}
              </h3>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default TrustedCompanies;
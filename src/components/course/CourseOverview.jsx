function CourseOverview() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold">
            Course Overview
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            This Full Stack Development program is designed to make you an
            industry-ready software developer with practical training,
            real-world projects and placement assistance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          <div className="bg-gray-50 rounded-2xl p-8 shadow">

            <h3 className="text-2xl font-bold mb-6">
              Course Highlights
            </h3>

            <ul className="space-y-4 text-lg">

              <li>✅ Duration : 6 Months</li>

              <li>✅ Offline + Online Classes</li>

              <li>✅ Daily Practical Sessions</li>

              <li>✅ Live Industry Projects</li>

              <li>✅ Placement Assistance</li>

              <li>✅ Mock Interviews</li>

              <li>✅ Resume Building</li>

              <li>✅ Industry Certification</li>

            </ul>

          </div>

          <div className="bg-blue-600 rounded-2xl p-8 text-white">

            <h3 className="text-2xl font-bold mb-6">
              Why Choose This Course?
            </h3>

            <p className="leading-8">
              Learn modern web development from scratch with expert trainers.
              Gain practical experience by working on live projects using
              HTML, CSS, JavaScript, React, Node.js, Express.js and MongoDB.
              Get career guidance, interview preparation and placement
              assistance to launch your IT career.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}

export default CourseOverview;
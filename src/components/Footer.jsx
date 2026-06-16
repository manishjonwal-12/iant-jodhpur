function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid md:grid-cols-4 gap-10">

          {/* Company Info */}
          <div>
            <h2 className="text-3xl font-bold text-blue-400 mb-4">
              IANT Jodhpur
            </h2>

            <p className="text-gray-300 leading-7">
              Leading IT Training Institute offering
              industry-ready courses in Full Stack
              Development, Data Science, Cyber Security,
              Artificial Intelligence and more.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>
                <a href="/">Home</a>
              </li>

              <li>
                <a href="/about">About Us</a>
              </li>

              <li>
                <a href="/courses">Courses</a>
              </li>

              <li>
                <a href="/placements">Placements</a>
              </li>

              <li>
                <a href="/contact">Contact</a>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Popular Courses
            </h3>

            <ul className="space-y-3 text-gray-300">
              <li>Full Stack Development</li>
              <li>Data Science</li>
              <li>Cyber Security</li>
              <li>AI & Machine Learning</li>
              <li>Python Programming</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              Contact Info
            </h3>

            <div className="space-y-3 text-gray-300">
              <p>📍 Jodhpur, Rajasthan</p>
              <p>📞 +91 XXXXX XXXXX</p>
              <p>✉️ info@iantjodhpur.com</p>
              <p>🕒 Mon - Sat | 9 AM - 7 PM</p>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400">
          <p>
            © 2025 IANT Jodhpur. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
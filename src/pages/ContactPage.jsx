function ContactPage() {
  return (
    <section className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-5xl font-bold text-center mb-4">
          Contact Us
        </h1>

        <p className="text-center text-gray-600 mb-12">
          Get in touch with IANT Jodhpur for admissions and course inquiries.
        </p>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Info */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold mb-6">
              Contact Information
            </h2>

            <div className="space-y-4">
              <p><strong>📍 Address:</strong> Jodhpur, Rajasthan</p>
              <p><strong>📞 Phone:</strong> +91 XXXXX XXXXX</p>
              <p><strong>✉️ Email:</strong> info@iantjodhpur.com</p>
              <p><strong>🕒 Timing:</strong> 9 AM - 7 PM</p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold mb-6">
              Send Enquiry
            </h2>

            <form className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-3 border rounded-lg"
              />

              <input
                type="text"
                placeholder="Mobile Number"
                className="w-full p-3 border rounded-lg"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full p-3 border rounded-lg"
              />

              <select className="w-full p-3 border rounded-lg">
                <option>Select Course</option>
                <option>Full Stack Development</option>
                <option>Data Science</option>
                <option>Cyber Security</option>
                <option>AI & Machine Learning</option>
              </select>

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full p-3 border rounded-lg"
              ></textarea>

              <button className="w-full bg-blue-600 text-white py-3 rounded-lg">
                Submit Enquiry
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

export default ContactPage;
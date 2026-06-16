function Contact() {
  return (
    <section className="py-20 bg-blue-600 text-white">
      <h2 className="text-4xl font-bold text-center mb-10">
        Contact Us
      </h2>

      <div className="max-w-3xl mx-auto px-6">
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Name"
            className="w-full p-3 rounded text-black"
          />

          <input
            type="text"
            placeholder="Mobile Number"
            className="w-full p-3 rounded text-black"
          />

          <textarea
            placeholder="Message"
            className="w-full p-3 rounded text-black"
            rows="5"
          ></textarea>

          <button className="bg-white text-blue-600 px-6 py-3 rounded-lg">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
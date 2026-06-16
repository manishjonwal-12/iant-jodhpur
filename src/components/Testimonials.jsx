function Testimonials() {
  return (
    <section className="py-20">
      <h2 className="text-4xl font-bold text-center mb-12">
        Student Testimonials
      </h2>

      <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6 px-6">
        <div className="shadow-lg p-6 rounded-xl">
          <p>
            Great training and placement support.
          </p>
          <h4 className="font-bold mt-4">Rahul</h4>
        </div>

        <div className="shadow-lg p-6 rounded-xl">
          <p>
            Excellent faculty and practical learning.
          </p>
          <h4 className="font-bold mt-4">Mohit</h4>
        </div>

        <div className="shadow-lg p-6 rounded-xl">
          <p>
            Helped me get my first IT job.
          </p>
          <h4 className="font-bold mt-4">Pooja</h4>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
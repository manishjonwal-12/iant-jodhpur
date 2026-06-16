function Gallery() {
  const images = [
    "/Images/IANT 1.jpeg",
    "/Images/IANT 2.jpeg",
    "/Images/IANT 3.jpeg",
    "/Images/IANT 4.jpeg",
    "/Images/IANT 5.jpeg",
    "/Images/IANT 6.jpeg"
  ];

  return (
    <section className="py-20 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-12">
        Our Gallery
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6">
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Gallery ${index + 1}`}
            className="w-full h-64 object-cover rounded-xl shadow-lg hover:scale-105 transition duration-300"
          />
        ))}
      </div>
    </section>
  );
}

export default Gallery;
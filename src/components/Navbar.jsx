function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-white shadow-md sticky top-0">
      <h2 className="text-3xl font-bold text-blue-600">
        IANT Jodhpur
      </h2>

      <ul className="flex gap-8 font-medium">
        <li>Home</li>
        <li>Courses</li>
        <li>Placements</li>
        <li>Gallery</li>
        <li>Contact</li>
      </ul>

      <button className="bg-blue-600 text-white px-6 py-3 rounded-lg">
        Apply Now
      </button>
    </nav>
  );
}

export default Navbar;
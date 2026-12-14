
import { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
const [activeLink, setActiveLink] = useState("Home");
  // Available courses
  const courses = [
    { name: "Web Development", link: "#web-development" },
    { name: "Artificial Intelligence", link: "#artificial-intelligence" },
    { name: "Graphic Designing", link: "#graphic-design" },
    { name: "Digital Marketing", link: "#digital-marketing" },
    { name: "Business & Freelancing", link: "#business" },
  ];

  // Search filtering
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Close mobile menu after navigation
  const closeMenu = () => {
    setMenuOpen(false);
    setCoursesOpen(false);
  };

  return (
    <header className="navbar">

      {/* LOGO */}
      <a href="#home" className="logo" onClick={closeMenu}>
        <div className="logo-icon">🎓</div>

        <div className="logo-text">
          <h2>Prompt Minds</h2>
          <span>Learn · Build · Grow</span>
        </div>
      </a>

      {/* NAVIGATION */}
      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>

        <a
  href="#home"
  className={activeLink === "Home" ? "active" : ""}
  onClick={() => {
    setActiveLink("Home");
    closeMenu();
  }}
>
  Home
</a>

        {/* COURSES DROPDOWN */}
        
{/* COURSES DROPDOWN */}
<div className="nav-dropdown">

  {/* COURSES TEXT */}
  <a
    href="#courses"
    className={`dropdown-toggle ${
      activeLink === "Courses" ? "active" : ""
    }`}
    onClick={() => {
      setActiveLink("Courses");
      closeMenu();
    }}
  >
    Courses
  </a>

  {/* DROPDOWN ARROW */}
  <button
    type="button"
    className="dropdown-arrow"
    onClick={() => setCoursesOpen(!coursesOpen)}
    aria-label="Show courses"
    aria-expanded={coursesOpen}
  >
    {coursesOpen ? "⌃" : "⌄"}
  </button>

  {/* DROPDOWN MENU */}
  <div className={`dropdown-menu ${coursesOpen ? "show" : ""}`}>
    {courses.map((course) => (
      <a
        key={course.name}
        href={course.link}
        onClick={closeMenu}
      >
        {course.name}
      </a>
    ))}
  </div>

</div>

        {["About", "Instructors", "Pricing", "Blog", "Contact"].map((item) => (
  <a
    key={item}
    href={`#${item.toLowerCase()}`}
    className={activeLink === item ? "active" : ""}
    onClick={() => {
      setActiveLink(item);
      closeMenu();
    }}
  >
    {item}
  </a>
))}

      </nav>

      {/* RIGHT ACTIONS */}
      <div className="nav-actions">

        {/* SEARCH */}
        <div className="search-wrapper">

          <button
            className="search-btn"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Toggle course search"
            aria-expanded={searchOpen}
          >
            <svg viewBox="0 0 24 24" fill="none">
              <circle
                cx="11"
                cy="11"
                r="7"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M16 16L21 21"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>

          {searchOpen && (
            <div className="search-panel">

              <input
                type="search"
                placeholder="Search courses..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />

              <div className="search-results">
                {filteredCourses.length > 0 ? (
                  filteredCourses.map((course) => (
                    <a
                      key={course.name}
                      href={course.link}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                    >
                      {course.name}
                    </a>
                  ))
                ) : (
                  <p>No courses found.</p>
                )}
              </div>

            </div>
          )}

        </div>

        {/* CTA BUTTON */}
        <a href="#courses" className="start-btn" onClick={closeMenu}>
          Start Learning <span>→</span>
        </a>

        {/* MOBILE MENU */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

      </div>

    </header>
  );
}

export default Navbar;

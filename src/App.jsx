
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import Courses from "./components/Courses";
import About from "./components/About";
import WebDevelopment from "./pages/WebDevelopment";
import WhyChooseUs from "./components/WhyChooseUs";
import Instructors from "./components/Instructors";
import Pricing from "./components/Pricing";
import Blog from "./components/Blog";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
function Home() {
  return (
    <>
      <Hero />
      <Benefits />
      <Courses />
      <About />
      <WhyChooseUs />
      <Instructors />
      <Pricing />
      <Blog />
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="navbar-spacer"></div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/courses/web-development"
          element={<WebDevelopment />}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;

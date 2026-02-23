import React from "react";
import Navbar from "./components/Navbar";
import Slider from "./components/Slider";
import Services from "./pages/Services";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";
import Home from "./pages/Home";

function App() {
  return (
    <div>
      <Navbar />

      <section id="home">
        <Slider />
        <Home/>
      </section>

      <section id="services">
        <Services />
      </section>

      <section id="products">
        <Products />
      </section>

      <section id="contact">
        <Contact />
      </section>

      <Footer />
    </div>
  );
}

export default App;
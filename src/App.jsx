// src/App.jsx
import React from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Section from "./components/Section";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Nav />
      <main className="flex-grow">
        <Hero />
        <Section
          title="iPhone 15 Pro"
          subtitle="Titanium. A17 Pro chip. And so much more."
          imageUrl="/iphone15pro.jpg"
        />
        <Section
          title="Apple Watch Series 9"
          subtitle="A healthy leap ahead."
          imageUrl="/watchseries9.jpg"
          reverse={true}
        />
        {/* Add more Section components as needed */}
      </main>
      <Footer />
    </div>
  );
}

export default App;


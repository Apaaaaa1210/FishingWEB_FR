import { useState } from "react";
import Navbar from "./navbar/navbar";
import { Routes, Route } from "react-router-dom";
import Home from "./page/Home";
import About from "./page/About";
import Collection from "./page/Collection";
import "./App.css";
import Spot from "./page/Spot";

function App() {
  return (
    <div className="relative">
      <Navbar />

      <section id="Home">
        <Home />
      </section>

      <section id="About">
        <About />
      </section>

      <section id="Collection">
        <Collection />
      </section>

      <section id="Spot">
        <Spot />
      </section>
    </div>
  );
}

export default App;

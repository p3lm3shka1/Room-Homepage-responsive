import "./App.scss";

import Hero from "./components/Hero/Hero";
import About from "./components/About/About";

function App() {
  return (
    <section className="container">
      <Hero />
      <About />
    </section>
  );
}

export default App;

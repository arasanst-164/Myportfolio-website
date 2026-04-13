import './index.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Project from './components/Project';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">

      <Header />

      <main>
        <section id="home">
          <Hero />
        </section>

        <About />
        <Project />
        <Resume />
        <Contact />
      </main>

      <Footer />

    </div>
  );
}

export default App;
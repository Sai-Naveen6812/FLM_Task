import './App.css';
import About from './components/About/About';
import Footer from './components/Footer/Footer';
import Hero from './components/Hero/Hero';
import Nav from './components/Navbar/Nav';
import Servicess from './components/Servicess/Servicess';
import Testimonials from './components/Testimonials/Testimonials';

function App() {
  return (
    <div className="App">
      <Nav />
      <Hero />
      <About />
      <Servicess />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;

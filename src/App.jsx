import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Publications from "./components/Publications"; // Add this

function App() {
  return (
    <div className="bg-slate-900 min-h-screen text-slate-300 selection:bg-indigo-500/30">
      <Navbar />
      <Hero />
      <Skills />
      <Education />
      <Projects />
      <Publications /> {/* Add this */}
      <footer className="py-20 text-center border-t border-slate-800">
        <p className="text-slate-500 text-sm">© {new Date().getFullYear()} Manoj P. Built with Vite & React</p>
      </footer>
    </div>
  );
}

export default App;
import { Code2 } from "lucide-react";

const Navbar = () => (
  <nav className="fixed w-full bg-slate-900/80 backdrop-blur-md z-50 border-b border-slate-800">
    <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2 text-white font-bold text-xl">
        <Code2 className="text-indigo-500"/> MANOJ
      </div>
      <div className="flex gap-6 text-sm text-slate-400">
        <a href="#projects" className="hover:text-white">Projects</a>
        <a href="#education" className="hover:text-white">Experience</a>
      </div>
    </div>
  </nav>
);
export default Navbar;
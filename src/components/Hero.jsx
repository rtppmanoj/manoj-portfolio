import { PERSONAL_INFO } from "../constants";
import { Github, Linkedin, Mail, FileText } from "lucide-react";

const Hero = () => (
  <section className="pt-32 pb-20 px-6 text-center">
    <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">
      Hi, I'm <span className="text-indigo-500">{PERSONAL_INFO.name}</span>
    </h1>
    <p className="text-slate-400 max-w-2xl mx-auto text-lg mb-8">
      {PERSONAL_INFO.objective}
    </p>

    <div className="flex flex-wrap justify-center gap-4 mb-10">
      {/* The Download Button */}
      <a 
        href="/Manoj_P_Resume.pdf" 
        download="Manoj_P_Resume.pdf"
        className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-full font-bold transition-colors"
      >
        <FileText size={20} />
        Download Resume
      </a>
      
      {/* Social Links */}
      <div className="flex items-center gap-4 px-4">
        <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white"><Github /></a>
        <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white"><Linkedin /></a>
        <a href={`mailto:${PERSONAL_INFO.email}`} className="text-slate-400 hover:text-white"><Mail /></a>
      </div>
    </div>
  </section>
);

export default Hero;
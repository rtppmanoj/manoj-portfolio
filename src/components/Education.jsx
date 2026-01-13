import { EDUCATION, ACHIEVEMENTS } from "../constants";
import { GraduationCap, Award } from "lucide-react";

const Education = () => (
  <section id="education" className="py-20 px-6 bg-slate-800/50">
    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
      <div>
        <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-2"><GraduationCap className="text-indigo-500"/> Education</h2>
        {EDUCATION.map((edu, i) => (
          <div key={i} className="mb-6 border-l-2 border-indigo-500 pl-4">
            <h3 className="text-white font-bold">{edu.institution}</h3>
            <p className="text-indigo-400 text-sm">{edu.degree} • {edu.duration}</p>
            <p className="text-slate-400 font-mono">{edu.score}</p>
          </div>
        ))}
      </div>
      <div>
        <h2 className="text-3xl font-bold text-white mb-8 flex items-center gap-2"><Award className="text-indigo-500"/> Achievements</h2>
        <ul className="space-y-4">
          {ACHIEVEMENTS.map((ach, i) => (
            <li key={i} className="text-slate-300 flex items-start gap-2">
              <span className="text-indigo-500 mt-1">▹</span> {ach}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
export default Education;
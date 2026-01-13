import { SKILLS } from "../constants";

const Skills = () => (
  <section id="skills" className="py-20 px-6 bg-slate-800/30">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-12 text-center">Technical Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {SKILLS.map((skillGroup, i) => (
          <div key={i} className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:shadow-xl hover:shadow-indigo-500/5 transition-all">
            <h3 className="text-indigo-500 font-bold mb-6 text-sm uppercase tracking-widest">
              {skillGroup.category}
            </h3>
            <div className="flex flex-wrap gap-3">
              {skillGroup.items.map((skill, j) => (
                <span key={j} className="text-slate-300 bg-slate-800 px-4 py-2 rounded-lg border border-slate-700 text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
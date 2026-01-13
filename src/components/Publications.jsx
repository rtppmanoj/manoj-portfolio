import { PUBLICATIONS } from "../constants";
import { BookOpen, ExternalLink } from "lucide-react";

const Publications = () => (
  <section id="publications" className="py-20 px-6 max-w-6xl mx-auto">
    <h2 className="text-3xl font-bold text-white mb-10 flex items-center gap-3">
      <BookOpen className="text-indigo-500" /> Research Publications
    </h2>
    <div className="space-y-6">
      {PUBLICATIONS.map((pub, i) => (
        <div key={i} className="bg-slate-800/40 p-6 rounded-2xl border border-slate-700 hover:border-indigo-500/50 transition-all">
          <h3 className="text-xl font-bold text-white mb-2 leading-tight">{pub.title}</h3>
          <p className="text-indigo-400 font-medium mb-1">{pub.journal}</p>
          <p className="text-slate-400 text-sm mb-4">{pub.details}</p>
          <div className="flex items-center gap-4">
            <span className="text-xs bg-slate-900 text-slate-400 px-3 py-1 rounded-full border border-slate-700">
              {pub.conference}
            </span>
            {pub.link !== "#" && (
              <a href={pub.link} className="text-indigo-400 hover:text-white flex items-center gap-1 text-sm transition-colors">
                View Paper <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Publications;
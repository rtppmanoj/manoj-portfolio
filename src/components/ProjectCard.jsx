import { Github, ExternalLink } from "lucide-react";

const ProjectCard = ({ title, subtitle, description, tech, link }) => (
  <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-indigo-500 transition-all flex flex-col h-full">
    <div className="flex justify-between items-start mb-2">
      <h3 className="text-xl font-bold text-white">{title}</h3>
      {/* GitHub Icon Link */}
      {link && (
        <a 
          href={link} 
          target="_blank" 
          rel="noreferrer" 
          className="text-slate-400 hover:text-indigo-400 transition-colors"
          title="View Source Code"
        >
          <Github size={20} />
        </a>
      )}
    </div>
    
    <p className="text-indigo-400 text-sm mb-3 font-medium">{subtitle}</p>
    <p className="text-slate-400 text-sm mb-6 leading-relaxed flex-grow">{description}</p>
    
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {tech.map(t => (
          <span key={t} className="px-2 py-1 bg-slate-900 text-[10px] uppercase tracking-wider text-indigo-300 rounded-md border border-slate-700">
            {t}
          </span>
        ))}
      </div>

      {/* Optional "View Project" Button */}
      {link && (
        <a 
          href={link} 
          target="_blank" 
          rel="noreferrer" 
          className="flex items-center justify-center gap-2 w-full py-2 bg-slate-900 hover:bg-slate-700 text-white text-sm rounded-lg border border-slate-700 transition-all"
        >
          View on GitHub <ExternalLink size={14} />
        </a>
      )}
    </div>
  </div>
);

export default ProjectCard;
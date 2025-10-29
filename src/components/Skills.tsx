import { Card } from "@/components/ui/card";
import { 
  Code2, 
  Database, 
  Globe, 
  Server, 
  Layers,
  GitBranch,
  FileCode,
  Box
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      category: "Languages",
      icon: Code2,
      skills: ["Python", "JavaScript", "TypeScript", "SQL", "HTML"]
    },
    {
      category: "Backend Frameworks",
      icon: Server,
      skills: ["Django", "FastAPI", "Flask", "Node.js", "Express"]
    },
    {
      category: "Frontend",
      icon: Globe,
      skills: ["React.js", "Bootstrap", "Sass", "CSS"]
    },
    {
      category: "Databases",
      icon: Database,
      skills: ["PostgreSQL", "MongoDB", "SQLite", "PrismaORM"]
    },
    {
      category: "DevOps & Tools",
      icon: GitBranch,
      skills: ["Git", "Docker", "Selenium"]
    },
    {
      category: "Other",
      icon: FileCode,
      skills: ["Microsoft Office"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-4 bg-secondary/30">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Technical <span className="text-gradient">Skills</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12" />

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Card 
              key={index}
              className="p-6 card-hover border-primary/20 bg-card/50 backdrop-blur"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-lg">
                  <category.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold">{category.category}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1 text-sm bg-primary/10 text-foreground rounded-full border border-primary/20 hover:bg-primary/20 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

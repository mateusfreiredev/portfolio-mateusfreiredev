import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Projects = () => {
  const navigate = useNavigate();

  const projects = [
    {
      id: "meuturnorotativo",
      name: "meuturnorotativo.com",
      year: "2025",
      shortDescription: "Web app that forecasts industrial rotating shifts, allowing users to predict future shifts quickly and accurately based on custom sequences, simplifying planning and decision-making.",
      image: "/meu_turno_rotativo.png",
      status: "Live"
    },
    {
      id: "hello-father",
      name: "Hello Father",
      year: "2025",
      shortDescription: "Automated Python bot that sends WhatsApp messages based on rotating shifts, ensuring timely communication across time zones.",
      image: "/hello_father.JPG",
      status: "Completed"
    },
    {
      id: "daily-summary",
      name: "Daily Summary - Job Vacancies",
      year: "2025",
      shortDescription: "Automated Python bot that scrapes job sites daily, filters opportunities by keywords, and emails relevant listings.",
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=800&q=80",
      status: "Active"
    },
    {
      id: "haccp-control",
      name: "Raw Material Receiving Control (HACCP)",
      year: "2024",
      shortDescription: "Automated Excel solution for tracking raw materials with color-coded alerts, improving compliance and inventory management.",
      image: "/haccp_control.png",
      status: "Completed"
    },
    {
      id: "production-control",
      name: "Production Control Spreadsheet",
      year: "2024",
      shortDescription: "Automated Excel tool that consolidates ice cream production by flavor, reducing errors and saving 91% of reporting time.",
      image: "production_control.png",
      status: "Completed"
    }
  ];

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Featured <span className="text-gradient">Projects</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12" />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="group overflow-hidden card-hover border-primary/20 bg-card/50 backdrop-blur cursor-pointer"
              onClick={() => navigate(`/project/${project.id}`)}
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <Badge 
                  className="absolute top-4 right-4 bg-gradient-to-r from-primary to-accent"
                >
                  {project.status}
                </Badge>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold">{project.name}</h3>
                  <span className="text-sm font-semibold px-3 py-1 rounded-md bg-gradient-to-r from-primary to-accent text-white">
                    {project.year}
                  </span>
                </div>
                
                <p className="text-muted-foreground mb-4 line-clamp-3 text-justify">
                  {project.shortDescription}
                </p>
                
                <div className="flex items-center text-primary font-semibold group-hover:gap-2 transition-all">
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

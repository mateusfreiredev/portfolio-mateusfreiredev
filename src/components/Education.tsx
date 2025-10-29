import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar } from "lucide-react";

const Education = () => {
  const education = [
    {
      degree: "Systems Analysis and Development",
      field: "Information Technologies and Systems",
      institution: "Faculdade Descomplica",
      location: "São Paulo, Brazil",
      period: "09/01/2024 – Current",
      status: "In Progress"
    },
    {
      degree: "International Trade",
      field: "International Trade and Business",
      institution: "Faculdade de Tecnologia de Barueri (FATEC)",
      location: "Barueri, Brazil",
      period: "02/01/2020 – 06/30/2023",
      status: "Completed"
    },
    {
      degree: "English Course",
      field: "Advanced Level",
      institution: "Centro Interescolar de Línguas (CIL)",
      location: "Brasília, Brazil",
      period: "02/2016 – 06/2019",
      status: "Completed"
    }
  ];

  return (
    <section id="education" className="py-20 px-4">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Education & <span className="text-gradient">Training</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12" />

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {education.map((edu, index) => (
            <Card 
              key={index}
              className="p-6 card-hover border-primary/20 bg-card/50 backdrop-blur"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="bg-gradient-to-br from-primary to-accent p-3 rounded-lg">
                  <GraduationCap className="h-6 w-6 text-primary-foreground" />
                </div>
                <Badge 
                  variant={edu.status === "In Progress" ? "default" : "secondary"}
                  className={edu.status === "In Progress" ? "bg-gradient-to-r from-primary to-accent" : ""}
                >
                  {edu.status}
                </Badge>
              </div>
              
              <h3 className="text-xl font-bold mb-2">{edu.degree}</h3>
              <p className="text-primary font-semibold mb-3">{edu.field}</p>
              
              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="font-semibold text-foreground">{edu.institution}</p>
                <p>{edu.location}</p>
                <div className="flex items-center gap-2 pt-2">
                  <Calendar className="h-4 w-4" />
                  <span>{edu.period}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

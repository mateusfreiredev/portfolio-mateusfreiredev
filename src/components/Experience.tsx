import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, Calendar } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "Colep Packaging",
      location: "Oliveira de Azeméis, Portugal",
      role: "Full-Stack Developer (Manufacturing Operator)",
      period: "08/2025 – Current",
      responsibilities: [
        "Development and implementation of a web application that calculates the work shift for a future date based on the last shift worked, automating schedule forecasting and reducing manual effort",
        "Application of automation tools and scripts to simplify routine tasks, and participation in continuous improvement initiatives aimed at operational optimization",
        "Monitoring and recording of process and quality indicators, making adjustments as needed to ensure production consistency",
        "Execution of machine adjustments, routine inspections, cleaning, and minor technical interventions to reduce downtime and maintain process stability"
      ]
    },
    {
      company: "Gelataria Sincelo",
      location: "Porto, Portugal",
      role: "Head of Innovation (General Manager)",
      period: "11/01/2023 – 04/30/2025",
      responsibilities: [
        "Responsible for designing and implementing improvements to the company's internal processes through digitization and automation, reducing rework and increasing operational efficiency",
        "Development of automated Excel spreadsheets for data analysis and tracking sales and cost indicators, including automatic calculation of product costs based on raw material prices",
        "Inventory management: physical counting, price updates, and standardization of controls, ensuring higher accuracy and cost control",
        "Responsible for leading and motivating teams of 4 to 7 employees, fostering a collaborative and results-driven work environment"
      ]
    },
    {
      company: "Itaú Unibanco S.A.",
      location: "São Paulo, Brazil",
      role: "Bank Manager (Investment Specialist - CEA)",
      period: "01/01/2022 – 07/31/2023",
      responsibilities: [
        "Utilization of digital systems and internal tools for information management, monitoring key indicators, and optimizing service processes",
        "Data analysis and results-driven decision making, improving efficiency in offerings and customer retention",
        "Working in a dynamic, goal-oriented environment, with a focus on problem-solving, clear communication, and continuous process improvement",
        "Providing consultative client service, identifying needs and proposing personalized solutions based on client profiles and financial data"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-4 bg-secondary/30">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Work <span className="text-gradient">Experience</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12" />

        <div className="max-w-5xl mx-auto">
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card 
                key={index}
                className="p-8 card-hover border-primary/20 bg-card/50 backdrop-blur"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground mb-2">
                      <Building2 className="h-4 w-4" />
                      <span className="font-semibold text-foreground">{exp.company}</span>
                      <span>·</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="w-fit">
                    <Calendar className="h-3 w-3 mr-1" />
                    {exp.period}
                  </Badge>
                </div>
                
                <ul className="space-y-2">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx} className="text-muted-foreground flex items-start">
                      <span className="text-primary mr-2">•</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink, Calendar, Code2 } from "lucide-react";

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const projects: Record<string, any> = {
    "meuturnorotativo": {
      name: "meuturnorotativo.com",
      year: "2025",
      status: "Live",
      image: "/meu_turno_rotativo.png",
      description: `I developed and deployed a web application in Python using Flask for the calculation and forecasting of rotating shifts in industrial environments. The system is accessible universally and allows users to input the date of their last workday, the corresponding shift, and a future date, automatically returning the predicted shift based on the company's custom rotational sequence (morning, night, afternoon).`,
      context: `While working under an unconventional rotating shift schedule in the industry, I encountered the complexity of planning future commitments due to the difficulty of manually calculating shifts for distant dates—a process prone to human error and time-consuming. To address this gap, I designed and launched meuturnorotativo.com, the world's first digital platform specialized in this type of shift forecasting. The solution significantly optimizes travel planning and appointment scheduling and is currently used by colleagues as a reliable tool for quick and accurate decision-making, even for long-term projections. The project is now in the process of expanding functionalities and integrating with Google Ads for monetization.`,
      link: "https://www.meuturnorotativo.com",
      technologies: ["Python", "Flask", "Booststrap", "HTML", "CSS"]
    },
    "hello-father": {
      name: "Hello Father",
      year: "2025",
      status: "Completed",
      image: "/hello_father.JPG",
      description: `I developed an automated agent in Python that sends WhatsApp messages to predefined contacts, with logic to calculate rotating shifts. The service was containerized using Docker, and execution was scheduled with Crontab (Linux), integrating the Evolution API (WhatsApp) for message delivery.`,
      context: `I live in Portugal, while my parents live in Brazil, which involves a time difference of 3–4 hours. Combined with my rotating shift schedule (06:00–14:00 / 14:00–22:00 / 22:00–06:00), this made it difficult to maintain regular contact. To address this, I developed an automated Python bot that estimates the weekly shift and sends WhatsApp messages at the beginning and end of each shift, ensuring communications occur at appropriate times. The solution, designed to operate continuously and reliably, has significantly increased the frequency of contact with my parents, allowing me to communicate with them almost daily.`,
      link: "https://github.com/mateusfreiredev/hello_father",
      technologies: ["Python", "Docker", "Crontab (Linux)", "Evolution API"]
    },
    "daily-summary": {
      name: "Daily Summary - Job Vacancies",
      year: "2025",
      status: "Active",
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80",
      description: `I developed an automated Python agent that performs web scraping on job sites such as LinkedIn, Indeed, and Net Empregos using Selenium. It filters job listings based on a list of keywords and excludes results using a list of unwanted keywords, then sends an email daily with links to the relevant positions. The execution is scheduled with Crontab (Linux) to run every day at 09:30, ensuring a consistent daily summary of opportunities aligned with my profile.`,
      context: `I needed an efficient way to identify and apply to job openings every day without wasting time on manual searches. I created this bot to serve as a daily reminder that helps me check job requirements, align my studies with market trends, and increase the frequency of applications, transforming a time-consuming process into an automated and reliable workflow.`,
      link: null,
      technologies: ["Python", "Selenium", "Crontab (Linux)", "Email Automation"]
    },
    "haccp-control": {
      name: "Raw Material Receiving Control (HACCP)",
      year: "2024",
      status: "Deployed",
      image: "/haccp_control.png",
      description: `I developed an automated Excel file for recording and tracking the receipt of raw materials, which automatically calculates the expiration date of each item and displays a color-coded visual alert system, indicating the time remaining until each product expires relative to the current date. The solution centralizes the recording of batches, dates, and delivery conditions, reduces manual errors, and transforms a legal obligation into a practical management tool.`,
      context: `To comply with Portuguese legislation requiring the recording of receipts according to the HACCP standard, I encountered a manual and mandatory process that, although necessary, did not provide strategic value for managing the gelato business. To turn this obligation into an advantage, I designed this solution, which not only centralizes and streamlines the consultation of historical records but also introduces an intelligent layer for monitoring expiration dates. In this way, I converted a tedious and repetitive task into a strategic database, which now supports decision-making through purchase projection reports, stock management, and consumption analysis, significantly improving operational efficiency and business planning.`,
      link: "https://docs.google.com/spreadsheets/d/1GNOXxezwSBs9eCzeV7pvvdS5yMAGHT7a/edit?usp=sharing&ouid=109820547826621072985&rtpof=true&sd=true",
      technologies: ["Microsoft Excel"]
    },
    "production-control": {
      name: "Production Control Spreadsheet",
      year: "2024",
      status: "Deployed",
      image: "/production_control.png",
      description: `I developed an automated Excel file that records and consolidates ice cream production by flavor, automatically aggregating all entries and calculating the quantity produced for each flavor. The solution reduces manual errors, transforms dispersed records into a usable database for reporting and decision support, and was designed to improve operational management.`,
      context: `Before this tool, I had to manually sum up all production entries in a logbook at the end of the month, a process that could take up to 2 hours. To eliminate human errors and increase efficiency, I developed the automated file, reducing the time for this task to 10 minutes (a 91.67% reduction). Beyond speeding up the work, the solution improved data reliability and supported decision-making, enabling monthly production reports, ingredient purchase projections, stock control, and other analyses that support operational decisions and planning.`,
      link: "https://docs.google.com/spreadsheets/d/1gqHfNkFNOVss3qjmKLPqGQUd2XzgKDgK/edit?usp=sharing&ouid=109820547826621072985&rtpof=true&sd=true",
      technologies: ["Microsoft Excel"]
    }
  };

  const project = id ? projects[id] : null;

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Button onClick={() => navigate("/")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen py-20 px-4">
      <div className="container max-w-5xl">
        <Button
          variant="ghost"
          className="mb-8 flex items-center" 
          onClick={() => {
            navigate("/"); 
            setTimeout(() => {
              const section = document.getElementById("projects");
              section?.scrollIntoView({ behavior: "smooth" });
            }, 100);
          }}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Button>


        <div className="space-y-8">
          {/* Hero Image */}
          <div className="relative h-96 rounded-xl overflow-hidden">
            <img 
              src={project.image} 
              alt={project.name}
              className="w-full h-full object-contain object-center"
            />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{project.name}</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{project.year}</span>
              </div>
            </div>
            {project.link && (
              <Button 
                size="lg"
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
                asChild
              >
                <a href={project.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View Project
                </a>
              </Button>
            )}
          </div>

          {/* Technologies */}
          <Card className="p-6 border-primary/20 bg-card/50 backdrop-blur">
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-bold">Technologies Used</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech: string, idx: number) => (
                <Badge key={idx} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </Card>

          {/* Description */}
          <Card className="p-6 border-primary/20 bg-card/50 backdrop-blur">
            <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {project.description}
            </p>
            
            <h3 className="text-xl font-bold mb-3">Project Context</h3>
            <p className="text-muted-foreground leading-relaxed">
              {project.context}
            </p>
          </Card>
        </div>
      </div>
    </main>
  );
};

export default ProjectDetail;

import { Card } from "@/components/ui/card";
import { Code2, Briefcase, TrendingUp } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack Expertise",
      description: "Proficient in Python, JavaScript, TypeScript with frameworks like Flask, Django, FastAPI and React"
    },
    {
      icon: Briefcase,
      title: "Business Background",
      description: "Degree in International Trade combined with experience in management, problem solving, business process improvement, innovation management"
    },
    {
      icon: TrendingUp,
      title: "Automation Specialist",
      description: "Expert in designing solutions that automate tasks, reduce costs, and increase operational efficiency"
    }
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          About <span className="text-gradient">Me</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12" />

        <div className="max-w-4xl mx-auto">
          <Card className="p-8 mb-8 border-primary/20 bg-card/50 backdrop-blur">
            <p className="text-lg text-muted-foreground leading-relaxed text-justify">
              Full-Stack Developer Freelancer with experience in <span className="text-foreground font-semibold">Python, JavaScript, and TypeScript</span>, 
              and proficiency in frameworks such as <span className="text-foreground font-semibold">Flask, Django, FastAPI and React</span>. <br /><br />
              Currently, I am specializing in automation through the <span className="text-primary font-semibold">Google IT Automation with Python </span> 
              program and pursuing a degree in <span className="text-primary font-semibold">Systems Analysis and Development (Information Technologies and Systems)</span>.
            </p>
          </Card>

          <div className="grid md:grid-cols-3 gap-6">
            {highlights.map((item, index) => (
              <Card 
                key={index}
                className="p-6 card-hover border-primary/20 bg-card/50 backdrop-blur"
              >
                <div className="bg-gradient-to-br from-primary to-accent p-3 rounded-lg w-fit mb-4">
                  <item.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-justify">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>

        <div className="max-w-2xl mx-auto mt-8 text-center">
          <p className="text-muted-foreground text-lg">
            In addition, I am highly proficient in <span className="text-primary font-semibold">English</span> and fluent in <span className="text-primary font-semibold">Portuguese</span> and <span className="text-primary font-semibold">Spanish</span>.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

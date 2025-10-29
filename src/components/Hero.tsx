import { Button } from "@/components/ui/button";
import { ArrowDownCircle, Github, Linkedin, Download } from "lucide-react";
import { BackgroundPaths } from "@/components/ui/background-paths";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 bg-background">
      {/* Animated background paths */}
      <BackgroundPaths />
      
      {/* Glow effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-float" />
      
      <div className="container relative z-10 text-center">
        <div className="animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hi, I'm <span className="text-gradient">Mateus Freire</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-4">
            Full-Stack Developer
          </p>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Specializing in <span className="text-primary font-semibold">Python, JavaScript, and TypeScript</span>.
            Building efficient, automated solutions that transform business operations.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
              onClick={() => scrollToSection("contact")}
            >
              Get In Touch
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => scrollToSection("projects")}
            >
              View Projects
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              asChild
            >
              <a href="/Mateus_Freire_CV_EN.pdf" download>
                <Download className="mr-2 h-4 w-4" />
                Download CV
              </a>
            </Button>
          </div>

          <div className="flex gap-4 justify-center mb-12">
            <Button 
              variant="ghost" 
              size="icon"
              className="hover:bg-primary/20"
              asChild
            >
              <a 
                href="https://www.linkedin.com/in/mateusfreiredev/" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className="hover:bg-primary/20"
              asChild
            >
              <a 
                href="https://github.com/mateusfreiredev" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
              >
                <Github className="h-5 w-5" />
              </a>
            </Button>
          </div>

          <div className="flex justify-center pt-2">
            <button
              onClick={() => scrollToSection("about")}
              className="cursor-pointer bg-transparent border-0 p-0"
              aria-label="Scroll to About section"
            >
              <ArrowDownCircle className="h-12 w-12 text-primary animate-float" />
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;

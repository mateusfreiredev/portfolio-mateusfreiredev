import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/30 py-12 px-4">
      <div className="container">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-bold mb-3 text-gradient">Mateus Freire</h3>
              <p className="text-muted-foreground">
                Full-Stack Developer specializing in automation and efficient web solutions.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#about" className="hover:text-primary transition-colors">About</a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-primary transition-colors">Experience</a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="font-semibold mb-3">Connect</h4>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="icon"
                  asChild
                >
                  <a 
                    href="https://www.linkedin.com/in/mateusfreiredev/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </Button>
                <Button 
                  variant="outline" 
                  size="icon"
                  asChild
                >
                  <a 
                    href="https://github.com/mateusfreiredev" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </Button>
                <Button 
                  variant="outline" 
                  size="icon"
                  asChild
                >
                  <a 
                    href="mailto:contact@mateusfreiredev.com"
                    aria-label="Email"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="pt-8 border-t border-border text-center text-muted-foreground">
            <p className="flex items-center justify-center gap-1">
              © {currentYear} Mateus Freire
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

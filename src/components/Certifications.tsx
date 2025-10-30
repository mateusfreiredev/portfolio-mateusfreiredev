import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, ExternalLink, Calendar, ChevronDown, ChevronUp } from "lucide-react";

const Certifications = () => {
  const [showAll, setShowAll] = useState(false);

  const certifications = [
    {
      title: "Electric Power Systems",
      organization: "University At Buffalo and The State University of New York",
      year: "10/2025",
      link: "https://www.coursera.org/account/accomplishments/records/D0PXQ90RFTDC"
    },
    {
      title: "Crash Course on Python",
      organization: "Google",
      year: "10/2025",
      link: "https://www.coursera.org/account/accomplishments/verify/BZS9ONY6DTCS"
    },
    {
      title: "BackEnd Developer",
      organization: "Faculdade Descomplica",
      year: "10/2025",
      link: "https://certificados.descomplica.com.br/graduacao/9f0c48537d068f46fb562deab87c9297ab24f71832918ae95358e0f0be1ba853"
    },
    {
      title: "Object-Oriented Developer",
      organization: "Faculdade Descomplica",
      year: "10/2025",
      link: "https://certificados.descomplica.com.br/graduacao/7bd5f7fc2867ea9948a7c2229adce076084d080dc35542c90fa2fa7c4de0e214"
    },
    {
      title: "Automation I – Task Automation",
      organization: "OneBitCode",
      year: "09/2025",
      link: "https://drive.google.com/file/d/1zIEqoX9d_BJ00152g21D4QFsmmbswvEU/view?usp=share_link"
    },
    {
      title: "Automation II – Web Scraping and API",
      organization: "OneBitCode",
      year: "09/2025",
      link: "https://drive.google.com/file/d/1p30sxk8jRtV18e968W9lgAUofsh8XViJ/view?usp=share_link"
    },
    {
      title: "Automation IV – Automation with AI Applications ",
      organization: "OneBitCode",
      year: "09/2025",
      link: "https://drive.google.com/file/d/1a3hNMbl9qT0d2IgI1RW8nKC8LYT87IZb/view?usp=share_link"
    },
    {
      title: "Automation V – Virtual Assistant ",
      organization: "OneBitCode",
      year: "09/2025",
      link: "https://drive.google.com/file/d/13MFuUUVjo_6HavhD6ZxWLY26NBvEyvWC/view?usp=share_link"
    },
    {
      title: "Python I – Introduction to Python ",
      organization: "OneBitCode",
      year: "08/2025",
      link: "https://drive.google.com/file/d/1SaIbsBW8eVVbk_XtnyMHAKZm58FCPZ0x/view?usp=share_link"
    },
    {
      title: "Python II – Modules and PIP ",
      organization: "OneBitCode",
      year: "09/2025",
      link: "https://drive.google.com/file/d/154MUnLxuN6mxKJ9mcY8D9ylrq-3KBO8L/view?usp=share_link"
    },
    {
      title: "Python III – OOP",
      organization: "OneBitCode",
      year: "09/2025",
      link: "https://drive.google.com/file/d/1QKU1rklRs1X_U0NnPGR8CV0EM9ZrFX_b/view?usp=share_link"
    },
    {
      title: "Python IV – File Handling ",
      organization: "OneBitCode",
      year: "09/2025",
      link: "https://drive.google.com/file/d/16Tc7BmPKLYrhfKQeibqViRif9r5A3kmr/view?usp=share_link"
    },
    {
      title: "Python V – Database Integration",
      organization: "OneBitCode",
      year: "09/2025",
      link: "https://drive.google.com/file/d/1RBdR2py8aQ_Zz_IUwKj34pz94Ht4Z32s/view?usp=share_link"
    },
    {
      title: "SQL Database with Python ",
      organization: "OneBitCode",
      year: "09/2025",
      link: "https://drive.google.com/file/d/1A1QbDUTs8836HXe6DZdq_04Jchrtv8NS/view?usp=share_link"
    },
    {
      title: "React + TypeScript – React Kanban Project",
      organization: "OneBitCode",
      year: "02/2025",
      link: "https://drive.google.com/file/d/1LxKlALWeQIStMaDc5TfEnuuFKu_sEiNl/view?usp=share_link"
    },
    {
      title: "React Fundamentals",
      organization: "OneBitCode",
      year: "02/2025",
      link: "https://drive.google.com/file/d/1IlST8SmeWaunczstatiX4MpNjPrvD9Qi/view?usp=share_link"
    },
    {
      title: "Bootstrap",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1zwiiZ5QRa4sEKxYzJNH-t8I39MKyr5WF/view?usp=share_link"
    },
    {
      title: "Git and GitHub",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1FEH7y4NXb__3Y8Xg3o9vyfeWL46Ph7Ew/view?usp=share_link"
    },
    {
      title: "Introduction to Node.js",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1tlp9J_YeEhazobDfL8NSzwUHZmz1Hevy/view?usp=share_link"
    },
    {
      title: "JavaScript I",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1PdGWOuviYySq7OOCdoOeNAbj-kWqKqS4/view?usp=share_link"
    },
    {
      title: "JavaScript II",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1aSHPMxNDd__n_ewcy4cdRNJCcry_FIpK/view?usp=share_link"
    },
    {
      title: "JavaScript III",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1pjWi_azJzrz79VPOt6oJbT59czGnymQF/view?usp=share_link"
    },
    {
      title: "JavaScript IV",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1XNEP5hCYzrRG3wBJsIw--21JmxyShja3/view?usp=share_link"
    },
    {
      title: "JavaScript V",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1WMKEQYDzkyjHB-LLtc-jU2Ue3297r741/view?usp=share_link"
    },
    {
      title: "JavaScript VI",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1xYNnvcdd4KLat8YfwCt9bYnjrPAoKvCi/view?usp=share_link"
    },
    {
      title: "Modern CSS",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1sYzh65crRB0WUr0Uvme_L5gmQMzyHTw8/view?usp=share_link"
    },
    {
      title: "Programmer",
      organization: "Faculdade Descomplica",
      year: "01/2025",
      link: "https://certificados.descomplica.com.br/graduacao/a2d0132d316ded4658a64a3d99d5ff4f4e709e46f824229466199367d5dd258e"
    },
    {
      title: "SQL Database ",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1J8z3tCcCS5C23diq3y2FcNrCRl8psqsT/view?usp=share_link"
    },
    {
      title: "SQL in Node.js and Prisma ORM",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/15tYmDU2ifdYWh91SoaDhaeBQWqqkqNjx/view?usp=share_link"
    },
    {
      title: "Sass",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1PswjfAn4_4YfQ2JU86iuyI9Lx8L8dXRY/view?usp=share_link"
    },
    {
      title: "TypeScript",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1vIkPHF-l6ShHc42cHAUaZ8D5syYoISx5/view?usp=share_link"
    },
    {
      title: "Web Applications with Node.js",
      organization: "OneBitCode",
      year: "01/2025",
      link: "https://drive.google.com/file/d/1zF8c8ZF0064HS1hag9qwNa5AQvAEJYOH/view?usp=share_link"
    },
    {
      title: "Basic Frontend",
      organization: "Faculdade Descomplica",
      year: "11/2024",
      link: "https://certificados.descomplica.com.br/graduacao/2dbe7b33c8069e72fe7dc8dda3a82cbc820ee529dc4d27f158da4f82f46d8ddd"
    },
    {
      title: "Artificial Intelligence Tools and Applications ",
      organization: "Faculdade Descomplica",
      year: "08/2024",
      link: "https://certificados.descomplica.com.br/graduacao/2dbe7b33c8069e72fe7dc8dda3a82cbc820ee529dc4d27f158da4f82f46d8ddd"
    },
    {
      title: "HTML5",
      organization: "OneBitCode",
      year: "07/2024",
      link: "https://drive.google.com/file/d/1RoDAO4JYH4FuMLEXGoJfoWCetavIjn2-/view?usp=share_link"
    },
    {
      title: "CSS3",
      organization: "OneBitCode",
      year: "07/2024",
      link: "https://drive.google.com/file/d/1mrbbKi0eJBQ7gtR5LEvTao2zAvMoocrt/view?usp=share_link"
    },
    {
      title: "ANBIMA Investment Specialist Certification (CEA)",
      organization: "ANBIMA",
      year: "03/2022",
      link: "https://drive.google.com/file/d/1BkLagGNNC_BQaL_zMAF5rJZfhw42qyr0/view?usp=share_link"
    }
  ];

const visibleCerts = showAll ? certifications : certifications.slice(0, 9);

  return (
    <section id="certifications" className="py-20 px-4 bg-secondary/30">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Certifications & <span className="text-gradient">Courses</span>
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-12" />

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCerts.map((cert, index) => (
            <Card 
              key={index}
              className="p-6 card-hover border-primary/20 bg-card/50 backdrop-blur"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-lg">
                  <Award className="h-5 w-5 text-primary-foreground" />
                </div>
                <Badge variant="outline">
                  <Calendar className="h-3 w-3 mr-1" />
                  {cert.year}
                </Badge>
              </div>
              
              <h3 className="text-lg font-bold mb-2 line-clamp-2">{cert.title}</h3>
              <p className="text-sm text-primary font-semibold mb-4">{cert.organization}</p>
              
              {cert.link !== "#" && (
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  asChild
                >
                  <a 
                    href={cert.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Certificate
                  </a>
                </Button>
              )}
            </Card>
          ))}
        </div>

        {certifications.length > 9 && (
          <div className="flex justify-center mt-10">
            <Button 
              variant="ghost"
              size="lg"
              className="flex items-center gap-2"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? (
                <>
                  Show Less <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Show More <ChevronDown className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Certifications;
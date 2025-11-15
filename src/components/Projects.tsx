import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Bookler",
    description:
      "A responsive booking web app built with React, Tailwind CSS, and Flowbite UI, featuring category-based filtering and dynamic routing.",
    technologies: ["React", "Tailwind CSS", "Flowbite", "React Router"],
    github: "https://github.com/MariamAhmedAbdelmaqsoud/Booking-app-react",
    demo: "https://booking-app-react-ebex.vercel.app/",
    color: "from-blue-500 to-cyan-500",
  },

  {
    title: "Couch Potato",
    description:
      "Dynamic movie application using Angular with TMDb API, featuring multilingual support (English, Arabic) and favorites management.",
    technologies: ["Angular", "TypeScript", "TMDb API", "Angular Signals"],
    github: "https://github.com/MariamAhmedAbdelmaqsoud/angular-movie-app",
    demo: "https://angular-movie-app-7tja.vercel.app/",
    color: "from-orange-500 to-red-500",
  },
  {
    title: "NutriFast",
    description:
      "E-commerce nutrition and meal-planning web app with recipe browsing, meal filtering, and detailed nutritional information.",
    technologies: ["React", "JavaScript", "Tailwind CSS", "React Router"],
    github: "https://github.com/BelalMuhammed/Nutrifast",
    demo: "https://nutrifast-nine.vercel.app/",
    color: "from-green-500 to-emerald-500",
  },
  {
    title: "PopcornFlix",
    description:
      "Responsive movie browsing web app with TMDb API integration, featuring search, favorites, and local storage handling.",
    technologies: ["JavaScript", "HTML", "CSS", "TMDb API"],
    github: "https://github.com/MariamAhmedAbdelmaqsoud/Movie-App",
    demo: "https://mariamahmedabdelmaqsoud.github.io/Movie-App/",
    color: "from-purple-500 to-pink-500",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work and side projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elegant group"
            >
              <div className={`h-2 bg-gradient-to-r ${project.color}`} />

              <div className="p-6 space-y-4">
                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2 hover:border-primary hover:text-primary"
                    asChild
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    className="flex items-center gap-2 bg-gradient-to-r from-primary to-accent"
                    asChild
                  >
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </Button>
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

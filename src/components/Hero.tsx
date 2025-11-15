import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
// import profilePhoto from "../assets/profile-photo.png";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background -z-10" />
      
      <div className="max-w-6xl mx-auto w-full">
        <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          {/* Profile Image */}
          {/* <div className="w-52 h-2 mx-auto rounded-full bg-gradient-to-br from-primary to-accent p-1 shadow-elegant">
            <img 
              src={profilePhoto} 
              alt="Mariam Ahmed" 
              className="w-full h-full rounded-full object-cover"
            />
          </div> */}

          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Mariam Ahmed
            </h1>
            <p className="text-2xl md:text-3xl text-muted-foreground font-medium">
              Front-End Developer
            </p>
            <div className="flex items-center justify-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>Alexandria, Egypt</span>
            </div>
          </div>

          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto leading-relaxed">
            Creative and detail-oriented Front-End Developer with experience in HTML, CSS, SASS, JavaScript, React, and Angular. 
            Passionate about CSS and bringing designs to life with clean code and smooth user experiences.
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <Button 
              variant="default" 
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all shadow-elegant"
              asChild
            >
              <a href="#contact">Get In Touch</a>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
              asChild
            >
              <a href="#projects">View Projects</a>
            </Button>
          </div>

          <div className="flex gap-4 justify-center pt-8">
            <a 
              href="mailto:mariam.a.abdelmaqsod98@gmail.com"
              className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all shadow-card hover:shadow-elegant"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/mariam-ahmed-a545aa316/"
              className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all shadow-card hover:shadow-elegant"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="https://github.com/MariamAhmedAbdelmaqsoud"
              className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all shadow-card hover:shadow-elegant"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

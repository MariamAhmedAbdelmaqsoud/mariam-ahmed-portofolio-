import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Github, Linkedin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Get In Touch
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm always open to new opportunities and collaborations. Feel free to reach out!
          </p>
        </div>

        <div className="bg-card rounded-2xl p-8 md:p-12 border border-border shadow-elegant">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Email</h3>
                  <a 
                    href="mailto:mariam.a.abdelmaqsod98@gmail.com"
                    className="text-muted-foreground hover:text-primary transition-colors break-all"
                  >
                    mariam.a.abdelmaqsod98@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Phone</h3>
                  <a 
                    href="tel:+201062068068029"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    01062068068029
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Location</h3>
                  <p className="text-muted-foreground">Alexandria, Egypt</p>
                </div>
              </div>
            </div>

            {/* Social Links & CTA */}
            <div className="flex flex-col justify-between">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Connect With Me
                </h3>
                
                <div className="space-y-3">
                  <a
                    href="https://www.linkedin.com/in/mariam-ahmed-a545aa316/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground transition-all group"
                  >
                    <Linkedin className="w-5 h-5" />
                    <span className="font-medium">LinkedIn Profile</span>
                  </a>

                  <a
                    href="https://github.com/MariamAhmedAbdelmaqsoud"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-xl bg-secondary hover:bg-primary hover:text-primary-foreground transition-all group"
                  >
                    <Github className="w-5 h-5" />
                    <span className="font-medium">GitHub Profile</span>
                  </a>
                </div>
              </div>

              <Button
                size="lg"
                className="w-full mt-6 bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-all shadow-elegant"
                asChild
              >
                <a href="mailto:mariam.a.abdelmaqsod98@gmail.com">
                  Send Me an Email
                </a>
              </Button>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center space-y-4">
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>Open to opportunities</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500" />
              <span>Available for freelance</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

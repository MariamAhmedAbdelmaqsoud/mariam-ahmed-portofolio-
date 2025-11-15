import { GraduationCap, Briefcase } from "lucide-react";

const experiences = [
  {
    type: "training",
    title: "4-Month Intensive Code Camps (ICC)",
    organization: "Information Technology Institute (ITI)",
    location: "Alexandria Branch",
    period: "Feb 2025 – Aug 2025",
    description: "Frontend Track"
  },
  {
    type: "training",
    title: "Front-End Development Diploma",
    organization: "Digital Egypt Pioneers Program",
    period: "Apr 2024 – Oct 2024",
    description: "Comprehensive training in modern frontend technologies"
  },
  {
    type: "education",
    title: "Bachelor's Degree in Physics and Science",
    organization: "Alexandria University",
    location: "Faculty of Science",
    period: "Sep 2018 – Jul 2021",
    description: "Strong foundation in analytical thinking and problem-solving"
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6 bg-gradient-subtle">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Education & Experience
          </h2>
          <p className="text-lg text-muted-foreground">
            My learning journey and professional development
          </p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-primary/20" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative pl-20"
                style={{
                  animationDelay: `${index * 150}ms`,
                  animation: 'fade-in 0.5s ease-out forwards'
                }}
              >
                {/* Timeline dot */}
                <div className="absolute left-6 w-5 h-5 rounded-full bg-gradient-to-br from-primary to-accent border-4 border-background shadow-elegant" />

                <div className="bg-card rounded-2xl p-6 border border-border hover:border-primary/50 transition-all duration-300 shadow-card hover:shadow-elegant">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
                      {exp.type === "education" ? (
                        <GraduationCap className="w-6 h-6 text-primary" />
                      ) : (
                        <Briefcase className="w-6 h-6 text-accent" />
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                        <h3 className="text-xl font-bold text-foreground">
                          {exp.title}
                        </h3>
                        <span className="text-sm text-muted-foreground font-medium">
                          {exp.period}
                        </span>
                      </div>

                      <p className="text-primary font-semibold mb-2">
                        {exp.organization}
                      </p>

                      {exp.location && (
                        <p className="text-sm text-muted-foreground mb-2">
                          {exp.location}
                        </p>
                      )}

                      <p className="text-muted-foreground">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;

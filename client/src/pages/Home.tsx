import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Linkedin, MapPin, ExternalLink, BarChart3, Database, FileSpreadsheet, TrendingUp } from "lucide-react";
import { useEffect, useRef } from "react";

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    [heroRef, aboutRef, skillsRef, projectsRef].forEach((ref) => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  const skills = {
    dataAnalysis: ["Excel", "Power BI", "Power Query", "DAX", "Minitab", "Statistical Analysis", "Data Cleaning"],
    databases: ["SQL", "Data Modeling", "ETL"],
    design: ["Photoshop", "Illustrator", "Social Media Design", "Branding", "Visual Analytics"],
    tools: ["Microsoft Office Suite", "Google Sheets", "VBA", "Figma", "Adobe Creative Suite", "Canva"],
    soft: ["Problem Solving", "Team Work", "Time Management", "Communication", "Analytical Thinking"]
  };

  const projects = [
    {
      title: "Workforce Analytics Dashboard",
      description: "Developed a comprehensive HR analytics dashboard using Power BI, Power Query, and DAX. Built interactive visualizations for employee turnover analysis, payroll tracking, and performance KPIs.",
      achievements: [
        "Reduced HR reporting time by 50% through automated dashboard creation",
        "Analyzed data for 500+ employee records with 100% accuracy in turnover calculations"
      ],
      skills: ["Power BI", "Power Query", "DAX", "Figma", "Data Cleaning"],
      icon: BarChart3
    },
    {
      title: "Business Data Analysis Project",
      description: "Conducted full-scale business data analysis using Excel, Power BI, and Power Query. Built comprehensive data models connecting multiple data sources, created dynamic KPI calculations for profit analysis, sales performance, and product rankings.",
      achievements: [
        "Created automated reporting system reducing manual analysis time by 60%",
        "Designed interactive dashboards with drill-down capabilities for detailed business insights"
      ],
      skills: ["Excel", "Power BI", "Power Query", "Data Modeling", "KPI Development"],
      icon: TrendingUp
    }
  ];

  const experiences = [
    {
      title: "Senior Graphic Designer (Freelance)",
      period: "Aug 2024 - Present",
      description: "Specialized in social media design and branding using Photoshop and Illustrator. Applied design thinking and visual analytics to optimize brand messaging.",
      achievements: [
        "Managed 15+ client projects with 100% on-time delivery rate",
        "Increased client social media engagement by 35% through strategic visual design"
      ]
    },
    {
      title: "Data Entry Specialist at EgyPort",
      period: "Jul 2024 - Oct 2024",
      description: "Organized and cleaned customs data in Excel, ensuring data accuracy and integrity for import/export operations.",
      achievements: [
        "Improved data accuracy rate to 98% through systematic validation processes",
        "Reduced document processing time by 30% through Excel automation"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Ahmed Sherif
            </h1>
            <div className="flex gap-6">
              <a href="#about" className="hover:text-primary transition-colors">About</a>
              <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
              <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
              <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section ref={heroRef} className="min-h-screen flex items-center justify-center pt-20 opacity-0">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-primary text-lg font-medium">Hello, I'm</p>
                <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                  Ahmed Elsayed Sherif
                </h1>
                <p className="text-2xl md:text-3xl text-muted-foreground">
                  Junior Data Analyst
                </p>
                <p className="text-xl text-muted-foreground">
                  Power BI & Excel Specialist
                </p>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Transforming raw data into actionable business insights through advanced analytics, 
                visualization, and strategic problem-solving. Specialized in Power BI, Excel, and SQL.
              </p>
              <div className="flex gap-4">
                <Button asChild size="lg" className="group">
                  <a href="#contact">
                    Get In Touch
                    <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="#projects">View Projects</a>
                </Button>
              </div>
              <div className="flex gap-4 pt-4">
                <a href="mailto:ahmedelsayedshrif@gmail.com" className="hover:text-primary transition-colors">
                  <Mail className="h-6 w-6" />
                </a>
                <a href="https://www.linkedin.com/in/ahmed-s-sherif" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  <Linkedin className="h-6 w-6" />
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="relative w-full aspect-square max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5 rounded-full blur-3xl animate-pulse"></div>
                <img 
                  src="/ahmed-photo.png" 
                  alt="Ahmed Sherif" 
                  className="relative z-10 w-full h-full object-cover rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" ref={aboutRef} className="py-20 opacity-0">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-primary" />
                  Professional Background
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  Developed and delivered multiple data analysis projects using Excel, Power BI, Power Query, and DAX. 
                  Applied analytical, problem-solving, and statistical skills to transform raw data into actionable business insights.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Currently pursuing further education in SQL and Python while seeking opportunities to contribute 
                  to data-driven decision making in leading organizations.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileSpreadsheet className="h-5 w-5 text-primary" />
                  Education
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg">Bachelor's Degree in Accounting</h3>
                  <p className="text-muted-foreground">Damietta University</p>
                  <p className="text-sm text-muted-foreground">Sep 2023 - May 2027</p>
                </div>
                <div className="pt-4">
                  <h3 className="font-semibold mb-2">Languages</h3>
                  <div className="flex gap-2">
                    <Badge variant="secondary">Arabic (Native)</Badge>
                    <Badge variant="secondary">English (Fluent)</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 space-y-6">
            <h3 className="text-2xl font-bold">Experience</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {experiences.map((exp, index) => (
                <Card key={index} className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-all duration-300">
                  <CardHeader>
                    <CardTitle>{exp.title}</CardTitle>
                    <CardDescription>{exp.period}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-muted-foreground">{exp.description}</p>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" ref={skillsRef} className="py-20 bg-muted/30 opacity-0">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">Technical Skills</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Data Analysis
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.dataAnalysis.map((skill) => (
                    <Badge key={skill} variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-primary" />
                  Databases & Learning
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.databases.map((skill) => (
                    <Badge key={skill} variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileSpreadsheet className="h-5 w-5 text-primary" />
                  Design & Creative
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.design.map((skill) => (
                    <Badge key={skill} variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-all duration-300">
              <CardHeader>
                <CardTitle>Tools & Software</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.tools.map((skill) => (
                    <Badge key={skill} variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-all duration-300 md:col-span-2">
              <CardHeader>
                <CardTitle>Soft Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {skills.soft.map((skill) => (
                    <Badge key={skill} variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" ref={projectsRef} className="py-20 opacity-0">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <Card key={index} className="bg-card/50 backdrop-blur border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <CardTitle className="text-2xl">{project.title}</CardTitle>
                      </div>
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                    <div>
                      <h4 className="font-semibold mb-2">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {project.achievements.map((achievement, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="text-primary mt-1">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Technologies Used:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="border-primary/50">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-12 text-center">Get In Touch</h2>
          <Card className="max-w-2xl mx-auto bg-card/50 backdrop-blur border-border">
            <CardContent className="pt-6">
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 rounded-lg bg-background/50 hover:bg-background/80 transition-colors">
                  <Mail className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <a href="mailto:ahmedelsayedshrif@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                      ahmedelsayedshrif@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-background/50 hover:bg-background/80 transition-colors">
                  <Phone className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <a href="tel:+201060161524" className="text-muted-foreground hover:text-primary transition-colors">
                      +20 106 016 1524
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-background/50 hover:bg-background/80 transition-colors">
                  <Linkedin className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-semibold">LinkedIn</p>
                    <a href="https://www.linkedin.com/in/ahmed-s-sherif" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                      linkedin.com/in/ahmed-s-sherif
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-background/50 hover:bg-background/80 transition-colors">
                  <MapPin className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-muted-foreground">New Damietta, Egypt</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-6 text-center text-muted-foreground">
          <p>© 2024 Ahmed Elsayed Sherif. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

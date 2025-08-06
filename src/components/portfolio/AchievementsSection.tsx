import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Star, Users, TrendingUp, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const AchievementsSection = () => {
  const featuredProjects = [
    {
      id: "inventory-system",
      title: "Sistem Manajemen Inventori",
      category: "Project Management",
      description: "Memimpin pengembangan sistem inventori untuk perusahaan retail dengan tim 8 developer. Berhasil meningkatkan efisiensi tracking sebesar 40%.",
      achievement: "Proyek selesai tepat waktu dan under budget",
      impact: "40% peningkatan efisiensi",
      technologies: ["React", "Node.js", "PostgreSQL", "Docker"],
      duration: "6 bulan"
    },
    {
      id: "brand-campaign",
      title: "Kampanye Brand Awareness",
      category: "Social Media",
      description: "Merancang dan menjalankan kampanye media sosial untuk startup teknologi yang berhasil meningkatkan brand awareness secara signifikan.",
      achievement: "250% peningkatan followers",
      impact: "85% engagement rate",
      technologies: ["Instagram", "TikTok", "Canva", "Analytics"],
      duration: "3 bulan"
    },
    {
      id: "task-management",
      title: "Aplikasi Task Management",
      category: "Programming",
      description: "Full-stack web application untuk manajemen tugas tim dengan real-time collaboration dan responsive design yang modern.",
      achievement: "Real-time collaboration system",
      impact: "60% peningkatan produktivitas tim",
      technologies: ["React", "TypeScript", "Supabase", "Tailwind"],
      duration: "2 bulan"
    }
  ];

  const stats = [
    { label: "Proyek Selesai", value: "25+", color: "text-primary" },
    { label: "Klien Puas", value: "98%", color: "text-accent" },
    { label: "Tim Dipimpin", value: "50+", color: "text-primary" },
    { label: "Tahun Pengalaman", value: "5+", color: "text-accent" }
  ];

  const certifications = [
    "Certified Scrum Master (CSM)",
    "Google Analytics Certified",
    "AWS Cloud Practitioner",
    "Meta Social Media Marketing",
    "Project Management Professional (PMP)"
  ];

  return (
    <section id="achievements" className="py-20 bg-section-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore detailed case studies of my most impactful projects across different domains.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center shadow-card hover:shadow-glow transition-all duration-300 animate-slide-up">
              <CardContent className="pt-6">
                <div className={`text-3xl md:text-4xl font-bold mb-2 ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Projects Grid */}
        <div className="mb-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <Link key={index} to={`/project/${project.id}`} className="block group">
                <Card className="shadow-card hover:shadow-glow transition-all duration-300 cursor-pointer transform group-hover:scale-[1.02]">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {project.category}
                      </Badge>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Impact:</span>
                        <span className="font-medium text-primary">{project.impact}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Duration:</span>
                        <span className="font-medium">{project.duration}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 pt-2">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.technologies.length - 3}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Certifications Section */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Professional Certifications</CardTitle>
            <CardDescription className="text-center">
              Credentials that validate my expertise across different domains
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AchievementsSection;
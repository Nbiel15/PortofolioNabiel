import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Github, Calendar, Users, Target } from "lucide-react";

const ProjectDetail = () => {
  const { id } = useParams();

  const projects = {
    "inventory-system": {
      title: "Sistem Manajemen Inventori",
      category: "Project Management",
      description: "Sistem inventori terintegrasi yang dirancang khusus untuk perusahaan retail dengan multiple outlet. Proyek ini melibatkan koordinasi tim multidisiplin dan implementasi metodologi Agile untuk memastikan delivery yang tepat waktu.",
      longDescription: `
        Proyek ini dimulai dari kebutuhan klien untuk mengatasi masalah tracking inventory yang manual dan rawan error. Sebagai Project Manager, saya memimpin tim yang terdiri dari 8 developer, 2 UI/UX designer, dan 3 QA tester.

        Tantangan utama yang dihadapi:
        - Integrasi dengan sistem legacy yang sudah ada
        - Migrasi data dari 15+ outlet tanpa downtime
        - Training untuk 200+ staff di berbagai lokasi
        
        Solusi yang diterapkan:
        - Implementasi microservices architecture untuk scalability
        - Real-time sync menggunakan WebSocket
        - Progressive Web App untuk akses mobile
        - Automated backup dan disaster recovery system
      `,
      achievements: [
        "40% peningkatan efisiensi inventory tracking",
        "Eliminasi 95% human error dalam stock recording",
        "Real-time visibility across 15+ outlet",
        "ROI 300% dalam 6 bulan pertama"
      ],
      technologies: ["React", "Node.js", "PostgreSQL", "Docker", "Redis", "WebSocket", "PWA"],
      teamSize: "11 orang",
      duration: "6 bulan",
      budget: "$85,000",
      demoUrl: "https://inventory-demo.nabiel.dev",
      githubUrl: "https://github.com/nabiel/inventory-system",
      liveUrl: undefined,
      images: [
        "/demo/inventory-dashboard.png",
        "/demo/inventory-mobile.png",
        "/demo/inventory-reports.png"
      ],
      testimonial: {
        text: "Nabiel's leadership was exceptional. The project was delivered on time and exceeded our expectations.",
        author: "Sarah Johnson",
        position: "CTO, RetailMax Indonesia"
      }
    },
    "brand-campaign": {
      title: "Kampanye Brand Awareness Digital",
      category: "Social Media",
      description: "Kampanye digital marketing terintegrasi untuk startup teknologi yang berhasil meningkatkan brand awareness dan user acquisition secara eksponensial dalam 3 bulan.",
      longDescription: `
        Startup teknologi ini menghadapi tantangan rendahnya brand awareness di market yang kompetitif. Sebagai Social Media Manager, saya merancang strategi omnichannel yang mengintegrasikan konten organik dan paid advertising.

        Strategi yang diterapkan:
        - Content marketing dengan storytelling approach
        - Influencer partnership dengan micro dan macro influencer
        - User-generated content campaign
        - Community building di berbagai platform
        
        Execution plan:
        - Week 1-2: Brand identity strengthening
        - Week 3-6: Awareness campaign launch
        - Week 7-10: Engagement optimization
        - Week 11-12: Conversion focused campaign
      `,
      achievements: [
        "250% peningkatan followers di semua platform",
        "85% average engagement rate",
        "180% increase traffic ke website",
        "50+ UGC posts per minggu"
      ],
      technologies: ["Instagram", "TikTok", "LinkedIn", "Canva", "Adobe Creative Suite", "Hootsuite", "Google Analytics"],
      teamSize: "5 orang",
      duration: "3 bulan",
      budget: "$25,000",
      demoUrl: "https://brand-campaign.nabiel.dev",
      githubUrl: undefined,
      liveUrl: undefined,
      socialLinks: {
        instagram: "https://instagram.com/techstartup_demo",
        tiktok: "https://tiktok.com/@techstartup_demo"
      },
      images: [
        "/demo/social-analytics.png",
        "/demo/content-calendar.png",
        "/demo/campaign-results.png"
      ],
      testimonial: {
        text: "The campaign exceeded all our KPIs. Nabiel's creative approach and data-driven decisions were game-changing.",
        author: "Michael Chen",
        position: "Founder, TechInnovate"
      }
    },
    "task-management": {
      title: "Aplikasi Task Management Kolaboratif",
      category: "Programming",
      description: "Full-stack web application modern untuk manajemen tugas tim dengan real-time collaboration, notifications, dan analytics yang comprehensive.",
      longDescription: `
        Aplikasi ini dikembangkan untuk mengatasi masalah koordinasi tim remote yang semakin meningkat. Dengan focus pada user experience dan real-time collaboration, aplikasi ini menjadi solusi all-in-one untuk project management.

        Key Features yang dikembangkan:
        - Real-time collaborative editing
        - Smart notification system
        - Advanced project analytics
        - Time tracking integration
        - File sharing dan version control
        
        Technical Implementation:
        - Responsive design dengan mobile-first approach
        - Progressive Web App untuk offline capability
        - Real-time sync menggunakan Supabase Realtime
        - Advanced state management dengan Zustand
        - Automated testing dengan 95% coverage
      `,
      achievements: [
        "Real-time collaboration untuk 100+ concurrent users",
        "60% peningkatan produktivitas tim",
        "95% user satisfaction score",
        "Zero downtime sejak launch"
      ],
      technologies: ["React", "TypeScript", "Supabase", "Tailwind CSS", "Zustand", "React Query", "PWA", "Vite"],
      teamSize: "Solo project",
      duration: "2 bulan",
      budget: "Personal project",
      demoUrl: "https://taskapp-demo.nabiel.dev",
      githubUrl: "https://github.com/nabiel/task-management-app",
      liveUrl: "https://taskapp.nabiel.dev",
      images: [
        "/demo/taskapp-dashboard.png",
        "/demo/taskapp-kanban.png",
        "/demo/taskapp-analytics.png"
      ],
      testimonial: {
        text: "This app has transformed how our remote team collaborates. The real-time features are incredibly smooth.",
        author: "Emma Rodriguez",
        position: "Product Manager, DigitalFlow"
      }
    }
  };

  const project = projects[id as keyof typeof projects];

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <Link to="/">
            <Button>Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-nav-bg border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-lg font-semibold hover:text-primary transition-colors">
              <ArrowLeft className="w-5 h-5" />
              Back to Portfolio
            </Link>
            <Badge variant="secondary">{project.category}</Badge>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 px-6 bg-section-bg">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {project.title}
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              {project.description}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {project.demoUrl && (
                <Button asChild size="lg" className="rounded-full">
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    View Demo
                  </a>
                </Button>
              )}
              {project.githubUrl && (
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    Source Code
                  </a>
                </Button>
              )}
              {(project as any).liveUrl && (
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <a href={(project as any).liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Site
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Project Details */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Project Overview</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                {project.longDescription.split('\n').map((paragraph, index) => (
                  paragraph.trim() && (
                    <p key={index} className="mb-4">
                      {paragraph.trim()}
                    </p>
                  )
                ))}
              </div>
            </div>

            {/* Project Specs */}
            <div className="space-y-6">
              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5" />
                    Project Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-medium">{project.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Team Size:</span>
                    <span className="font-medium">{project.teamSize}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Budget:</span>
                    <span className="font-medium">{project.budget}</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Key Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {project.achievements.map((achievement, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardHeader>
                  <CardTitle>Technologies Used</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Section */}
      {project.demoUrl && (
        <section className="py-16 px-6 bg-section-bg">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">Live Demo</h2>
              <p className="text-lg text-muted-foreground">
                Explore the project in action
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-card overflow-hidden">
              <iframe
                src={project.demoUrl}
                className="w-full h-[600px] border-0"
                title={`${project.title} Demo`}
              />
            </div>
          </div>
        </section>
      )}

      {/* Testimonial */}
      {project.testimonial && (
        <section className="py-16 px-6">
          <div className="container mx-auto max-w-4xl">
            <Card className="shadow-card bg-section-bg">
              <CardContent className="p-12 text-center">
                <blockquote className="text-xl md:text-2xl font-medium mb-6 italic">
                  "{project.testimonial.text}"
                </blockquote>
                <div>
                  <div className="font-semibold">{project.testimonial.author}</div>
                  <div className="text-muted-foreground">{project.testimonial.position}</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 px-6 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold mb-6">
            Interested in Similar Projects?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Let's discuss how I can help bring your ideas to life
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild variant="secondary" size="lg" className="rounded-full">
              <Link to="/contact">Get In Touch</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link to="/">View More Projects</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
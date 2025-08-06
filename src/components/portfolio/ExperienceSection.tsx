import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Users, Code } from "lucide-react";

const ExperienceSection = () => {
  const experiences = {
    projectManager: {
      title: "Project Manager",
      icon: <Briefcase className="w-6 h-6" />,
      description: "Mengelola proyek dari perencanaan hingga eksekusi dengan metodologi Agile dan Scrum",
      skills: ["Agile", "Scrum", "Risk Management", "Team Leadership", "Budget Planning", "Stakeholder Management"],
      tools: ["Jira", "Trello", "Asana", "Monday.com", "Microsoft Project", "Slack", "Zoom", "Confluence"],
      projects: [
        {
          title: "Sistem Manajemen Inventori",
          description: "Memimpin pengembangan sistem inventori untuk perusahaan retail dengan tim 8 developer",
          duration: "6 bulan",
          achievement: "Meningkatkan efisiensi inventory tracking sebesar 40%"
        },
        {
          title: "Platform E-learning",
          description: "Koordinasi pengembangan platform pembelajaran online untuk institusi pendidikan",
          duration: "4 bulan",
          achievement: "Berhasil meluncurkan platform tepat waktu dengan 500+ pengguna aktif"
        }
      ]
    },
    socialMedia: {
      title: "Social Media Management",
      icon: <Users className="w-6 h-6" />,
      description: "Mengembangkan strategi konten dan mengelola kehadiran brand di berbagai platform media sosial",
      skills: ["Content Strategy", "Analytics", "Community Management", "Paid Ads", "Influencer Marketing", "Brand Development"],
      tools: ["Instagram", "Facebook", "TikTok", "LinkedIn", "Canva", "Adobe Creative Suite", "Hootsuite", "Google Analytics"],
      projects: [
        {
          title: "Kampanye Brand Awareness",
          description: "Merancang dan menjalankan kampanye media sosial untuk startup teknologi",
          duration: "3 bulan",
          achievement: "Meningkatkan followers sebesar 250% dan engagement rate 85%"
        },
        {
          title: "E-commerce Social Strategy",
          description: "Mengelola strategi media sosial untuk toko online dengan fokus pada konversi penjualan",
          duration: "Ongoing",
          achievement: "Meningkatkan traffic dari media sosial ke website sebesar 180%"
        }
      ]
    },
    programming: {
      title: "Programming",
      icon: <Code className="w-6 h-6" />,
      description: "Mengembangkan aplikasi web dan mobile dengan teknologi modern dan best practices",
      skills: ["React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", "MongoDB", "Docker"],
      tools: ["VS Code", "Git", "GitHub", "Figma", "Docker", "AWS", "Vercel", "Supabase"],
      projects: [
        {
          title: "Aplikasi Task Management",
          description: "Full-stack web application untuk manajemen tugas tim dengan real-time collaboration",
          duration: "2 bulan",
          achievement: "Implementasi real-time updates dan responsive design"
        },
        {
          title: "API Gateway Service",
          description: "Membangun microservice architecture dengan API gateway untuk sistem distributed",
          duration: "3 bulan",
          achievement: "Meningkatkan performa sistem sebesar 60% dengan load balancing"
        },
        {
          title: "API Gateway Service",
          description: "Membangun microservice architecture dengan API gateway untuk sistem distributed",
          duration: "3 bulan",
          achievement: "Meningkatkan performa sistem sebesar 60% dengan load balancing"
        }

      ]
    }
  };

  return (
    <section id="experience" className="py-20 bg-section-bg">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Pengalaman Profesional
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Berikut adalah pengalaman saya di berbagai bidang yang telah memberikan dampak positif bagi organisasi dan klien.
          </p>
        </div>

        <Tabs defaultValue="projectManager" className="w-full max-w-6xl mx-auto">
          <TabsList className="grid grid-cols-3 w-full mb-12 h-auto p-2">
            {Object.entries(experiences).map(([key, exp]) => (
              <TabsTrigger
                key={key}
                value={key}
                className="flex items-center gap-2 py-4 px-6 data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground"
              >
                {exp.icon}
                <span className="hidden sm:inline">{exp.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(experiences).map(([key, exp]) => (
            <TabsContent key={key} value={key} className="animate-slide-up">
              <div className="grid md:grid-cols-2 gap-8">
                <Card className="shadow-card hover:shadow-glow transition-all duration-300">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl">
                      {exp.icon}
                      {exp.title}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {exp.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3">Keahlian:</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="bg-accent/10 text-accent">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Tools yang Digunakan:</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.tools.map((tool) => (
                          <Badge key={tool} variant="outline" className="border-primary/20 text-primary">
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-6">
                  <h3 className="text-xl font-semibold">Proyek Terkini</h3>
                  {exp.projects.map((project, index) => (
                    <Card key={index} className="shadow-card hover:shadow-lg transition-all duration-300">
                      <CardHeader>
                        <CardTitle className="text-lg">{project.title}</CardTitle>
                        <CardDescription>{project.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Durasi:</span>
                            <span className="font-medium">{project.duration}</span>
                          </div>
                          <div>
                            <span className="text-sm text-muted-foreground">Pencapaian:</span>
                            <p className="text-sm mt-1 text-primary font-medium">{project.achievement}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default ExperienceSection;
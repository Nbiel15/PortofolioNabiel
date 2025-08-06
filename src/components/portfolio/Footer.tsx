import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Linkedin, Github, Phone } from "lucide-react";

const Footer = () => {
  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "nabiel@example.com",
      href: "mailto:nabiel@example.com"
    },
    {
      icon: <Linkedin className="w-5 h-5" />,
      label: "LinkedIn",
      value: "Muhammad Nabiel",
      href: "https://linkedin.com/in/muhammad-nabiel"
    },
    {
      icon: <Github className="w-5 h-5" />,
      label: "GitHub",
      value: "@muhammadnabiel",
      href: "https://github.com/muhammadnabiel"
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+62 812-3456-7890",
      href: "tel:+6281234567890"
    }
  ];

  return (
    <footer className="bg-hero-bg text-hero-text py-16">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Mari Berkolaborasi
          </h2>
          <p className="text-hero-text/70 max-w-2xl mx-auto text-lg">
            Siap untuk memulai proyek bersama? Hubungi saya untuk mendiskusikan 
            bagaimana kita dapat menciptakan solusi yang tepat untuk kebutuhan Anda.
          </p>
        </div>

        <Card className="max-w-4xl mx-auto mb-12 bg-hero-text/5 border-hero-text/20">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((contact, index) => (
                <a
                  key={index}
                  href={contact.href}
                  className="flex flex-col items-center text-center group hover:transform hover:scale-105 transition-all duration-300"
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center mb-3 group-hover:shadow-glow transition-all duration-300">
                    {contact.icon}
                  </div>
                  <span className="text-sm text-hero-text/60 mb-1">{contact.label}</span>
                  <span className="text-hero-text font-medium text-sm group-hover:text-primary-glow transition-colors">
                    {contact.value}
                  </span>
                </a>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <div className="flex justify-center gap-4">
            <Button 
              variant="outline" 
              size="lg"
              className="border-hero-text/30 text-hero-text hover:bg-hero-text hover:text-hero-bg transition-all duration-300"
              onClick={() => window.open('mailto:nabiel@example.com', '_blank')}
            >
              <Mail className="w-4 h-4 mr-2" />
              Kirim Email
            </Button>
            <Button 
              size="lg"
              className="bg-gradient-primary hover:shadow-glow transition-all duration-300"
              onClick={() => {
                const element = document.getElementById('hero');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Kembali ke Atas
            </Button>
          </div>
          
          <div className="text-hero-text/50 text-sm">
            <p>© 2024 Muhammad Nabiel. All rights reserved.</p>
            <p className="mt-1">Dibuat dengan passion dan teknologi modern</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
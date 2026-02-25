import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Download, Github, Linkedin, Mail } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      {/* Fixed navbar with glass effect */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/70 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tight">Julian Vazquez</div>
          
          <div className="hidden md:flex items-center gap-10 text-sm font-medium">
            <a href="#about" className="hover:text-cyan-400 transition-colors duration-200">About</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors duration-200">Experience</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors duration-200">Projects</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors duration-200">Contact</a>
          </div>

          <Button 
            variant="outline" 
            size="sm" 
            className="border-cyan-500/40 hover:bg-cyan-950/30"
            asChild
          >
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              <Download className="mr-2 h-4 w-4" />
              Resume
            </a>
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-16 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          {/* Avatar with glow */}
          <div className="flex justify-center">
            <div className="relative">
              <Avatar className="w-44 h-44 md:w-52 md:h-52 ring-4 ring-cyan-500/20 ring-offset-4 ring-offset-zinc-950">
                <AvatarImage 
                  src="/images/profile.jpg" 
                  alt="Julian Vazquez Sampedro" 
                />
                <AvatarFallback className="text-7xl bg-gradient-to-br from-zinc-800 to-zinc-900">
                  JV
                </AvatarFallback>
              </Avatar>
              <div className="absolute inset-0 rounded-full bg-cyan-500/10 blur-3xl animate-pulse-slow pointer-events-none"></div>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tighter">
            Julian Vazquez Sampedro
          </h1>

          <Badge 
            variant="outline" 
            className="text-lg md:text-xl px-6 py-3 bg-zinc-900/80 border-cyan-600/40 text-cyan-400 uppercase tracking-wide"
          >
            Senior Software Engineer & Architect
          </Badge>

          <p className="max-w-3xl mx-auto text-xl md:text-2xl text-zinc-300 leading-relaxed">
            Designing and building scalable SaaS platforms, cloud-native architectures, and AI-powered automation for finance, retail, and energy sectors.
          </p>

          <div className="flex flex-wrap justify-center gap-5 pt-6">
            <Button 
              size="lg" 
              className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 text-lg"
              asChild
            >
              <a href="#projects">View Projects</a>
            </Button>

            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/20 hover:bg-white/5 px-8 text-lg"
              asChild
            >
              <a href="#contact">Get in Touch</a>
            </Button>

            <Button size="icon" variant="ghost" className="h-12 w-12" asChild>
              <a href="https://www.linkedin.com/in/julianvazquez171" target="_blank" rel="noopener noreferrer">
                <Linkedin className="h-6 w-6" />
              </a>
            </Button>

            <Button size="icon" variant="ghost" className="h-12 w-12" asChild>
              <a href="https://github.com/julianvazquez171" target="_blank" rel="noopener noreferrer">
                <Github className="h-6 w-6" />
              </a>
            </Button>

            <Button size="icon" variant="ghost" className="h-12 w-12" asChild>
              <a href="mailto:julianvazquez171@gmail.com">
                <Mail className="h-6 w-6" />
              </a>
            </Button>
          </div>

          <p className="pt-12 text-sm text-zinc-500 tracking-wide uppercase">
            Madrid, Spain • Open to senior roles & freelance opportunities
          </p>
        </div>
      </section>

      {/* Placeholder for next sections – we'll add them one by one */}
      <section id="about" className="py-32 px-6 bg-black/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-5xl font-bold mb-12 text-center">About</h2>
          <p className="text-xl text-zinc-300 leading-relaxed max-w-3xl mx-auto">
            {/* We'll fill this with your professional summary next */}
            Coming soon...
          </p>
        </div>
      </section>
    </div>
  );
}
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { ArrowRight, Download, Terminal, Database, Palette, Briefcase, Code2, Layers } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <PageTransition>
      <Navigation />
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 lg:py-32 px-4 min-h-[90vh] flex items-center">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -translate-y-1/2 translate-x-1/2" />
          </div>
          
          <div className="max-w-7xl mx-auto relative z-10 w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Open for new opportunities
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-6">
                  Hi, I'm <span className="text-primary">Sonia Bilal</span><br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
                    Frontend Developer
                  </span>
                </h1>
                
                <p className="text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
                  Passionate about building pixel-perfect, accessible, and high-performance 
                  web experiences with React, Next.js, and modern tools.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <Link href="/projects">
                    <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/25">
                      View Projects <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button variant="outline" size="lg" className="h-12 px-8 text-base hover:bg-muted/50">
                      Let's Talk
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative flex justify-center lg:justify-end"
              >
                <div className="relative z-10 grid grid-cols-2 gap-4 max-w-md">
                  <FeatureCard 
                    icon={Code2} 
                    title="Frontend" 
                    desc="React, Next.js, TypeScript" 
                    delay={0.5} 
                  />
                  <FeatureCard 
                    icon={Database} 
                    title="Backend" 
                    desc="Python, PostgreSQL, Git" 
                    delay={0.6}
                    className="mt-12" 
                  />
                  <FeatureCard 
                    icon={Palette} 
                    title="Design" 
                    desc="Figma, Canva, UI/UX" 
                    delay={0.7} 
                  />
                  <FeatureCard 
                    icon={Terminal} 
                    title="AI Tools" 
                    desc="Prompt Engineering" 
                    delay={0.8}
                    className="mt-12" 
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Highlight */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Tech Stack</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS", "Python", "PostgreSQL", "GitHub", "Figma", "Canva"].map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="px-6 py-3 rounded-xl bg-card border border-border/50 text-foreground font-medium shadow-sm hover:border-primary/50 transition-colors"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Overview */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center flex items-center justify-center gap-3">
              <Briefcase className="text-primary" /> Experience
            </h2>
            <div className="bg-card border border-border/50 rounded-2xl p-8 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
               <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                 <div>
                   <h3 className="text-2xl font-bold">Frontend Developer</h3>
                   <p className="text-primary font-medium">Freelance / Independent</p>
                 </div>
                 <div className="px-4 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold">
                   1 Year Experience
                 </div>
               </div>
               <p className="text-muted-foreground leading-relaxed">
                 Specializing in building responsive, interactive, and user-friendly web applications. 
                 Experienced in modern frontend frameworks and design tools to deliver high-quality digital solutions.
               </p>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-12">Featured Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
               <ProjectPreviewCard 
                 title="Modern E-Commerce"
                 desc="A fully responsive shopping experience with React and Tailwind CSS."
                 tech={["React", "Tailwind", "JavaScript"]}
               />
               <ProjectPreviewCard 
                 title="AI Portfolio"
                 desc="Dynamic developer portfolio featuring prompt engineering integrations."
                 tech={["Next.js", "TypeScript", "OpenAI"]}
               />
               <ProjectPreviewCard 
                 title="SaaS Dashboard"
                 desc="Clean, data-focused management interface for business applications."
                 tech={["TypeScript", "PostgreSQL", "React"]}
               />
            </div>
            <Link href="/projects" className="inline-block mt-12">
              <Button variant="outline" size="lg" className="group">
                View All Projects <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center bg-primary rounded-3xl p-12 text-white">
            <h2 className="text-4xl font-bold mb-6">Have a project in mind?</h2>
            <p className="text-white/80 text-xl mb-8">
              I'm always looking for new challenges and collaborations. Let's build something amazing together.
            </p>
            <Link href="/contact">
              <Button size="lg" variant="secondary" className="h-12 px-8 text-base bg-white text-primary hover:bg-white/90">
                Contact Me
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </PageTransition>
  );
}

function FeatureCard({ 
  icon: Icon, 
  title, 
  desc, 
  delay, 
  className = "" 
}: { 
  icon: any, 
  title: string, 
  desc: string, 
  delay: number, 
  className?: string 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors shadow-lg ${className}`}
    >
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="font-display font-bold text-xl mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm">{desc}</p>
    </motion.div>
  );
}

function ProjectPreviewCard({ title, desc, tech }: { title: string, desc: string, tech: string[] }) {
  return (
    <div className="bg-card border border-border/50 rounded-2xl p-6 text-left hover:shadow-xl transition-shadow">
      <div className="h-40 bg-muted rounded-xl mb-6 flex items-center justify-center">
        <Layers className="w-12 h-12 text-muted-foreground/30" />
      </div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{desc}</p>
      <div className="flex flex-wrap gap-2">
        {tech.map(t => (
          <span key={t} className="text-[10px] uppercase tracking-wider font-bold px-2 py-1 bg-primary/5 text-primary rounded border border-primary/10">{t}</span>
        ))}
      </div>
    </div>
  );
}

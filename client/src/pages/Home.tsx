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
        <section className="relative overflow-hidden py-24 lg:py-40 px-6 min-h-[95vh] flex items-center">
          <div className="max-w-7xl mx-auto relative z-10 w-full">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-8 backdrop-blur-sm border border-primary/20">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                  </span>
                  Crafting Digital Excellence
                </div>
                
                <h1 className="text-6xl lg:text-8xl font-display font-bold leading-tight mb-8">
                  <span className="text-foreground">Sonia</span> <br />
                  <span className="gradient-text">Bilal</span>
                </h1>
                
                <p className="text-xl text-muted-foreground mb-12 max-w-xl leading-relaxed font-light">
                  Specializing in premium frontend development, building sophisticated
                  digital experiences with precision and passion.
                </p>
                
                <div className="flex flex-wrap gap-6">
                  <Link href="/projects">
                    <Button size="lg" className="btn-premium h-14 px-10 text-lg">
                      View Projects
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button variant="outline" size="lg" className="h-14 px-10 text-lg rounded-full border-2 hover:bg-primary/5 transition-all duration-300">
                      Let's Talk
                    </Button>
                  </Link>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative hidden lg:flex justify-end"
              >
                <div className="grid grid-cols-2 gap-6 max-w-lg">
                  <FeatureCard 
                    icon={Code2} 
                    title="Frontend" 
                    desc="React, Next.js, TS" 
                    delay={0.2} 
                  />
                  <FeatureCard 
                    icon={Database} 
                    title="Backend" 
                    desc="PostgreSQL, Python" 
                    delay={0.3}
                    className="mt-16" 
                  />
                  <FeatureCard 
                    icon={Palette} 
                    title="Design" 
                    desc="Figma, UI/UX" 
                    delay={0.4} 
                  />
                  <FeatureCard 
                    icon={Terminal} 
                    title="AI" 
                    desc="LLM Engineering" 
                    delay={0.5}
                    className="mt-16" 
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Skills Highlight */}
        <section className="py-32 bg-secondary/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-16 gradient-text">Modern Tech Stack</h2>
            <div className="flex flex-wrap justify-center gap-6">
              {["React", "Next.js", "TypeScript", "Tailwind", "PostgreSQL", "Figma", "Prompt Eng."].map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="px-8 py-4 premium-card text-foreground font-semibold shadow-sm hover:scale-105 transition-all duration-300"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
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
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={`p-8 premium-card ${className}`}
    >
      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary border border-primary/20">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-2xl font-bold mb-3">{title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{desc}</p>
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

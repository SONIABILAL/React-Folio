import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { ArrowRight, Download, Terminal, Database, Palette } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <PageTransition>
      <Navigation />
      <main className="flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 lg:py-32 px-4">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -translate-y-1/2 translate-x-1/2" />
          </div>
          
          <div className="max-w-7xl mx-auto relative z-10">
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
                  Available for freelance work
                </div>
                
                <h1 className="text-5xl lg:text-7xl font-display font-bold leading-tight mb-6">
                  Crafting Digital <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                    Experiences
                  </span>
                </h1>
                
                <p className="text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">
                  I'm a Full Stack Developer passionate about building accessible, 
                  pixel-perfect, and performant web applications that users love.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <Link href="/projects">
                    <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/25">
                      View Work <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                  <Button variant="outline" size="lg" className="h-12 px-8 text-base hover:bg-muted/50">
                    Download CV <Download className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="relative hidden lg:block"
              >
                <div className="relative z-10 grid grid-cols-2 gap-4">
                  <FeatureCard 
                    icon={Terminal} 
                    title="Frontend" 
                    desc="React, TypeScript, Tailwind" 
                    delay={0.5} 
                  />
                  <FeatureCard 
                    icon={Database} 
                    title="Backend" 
                    desc="Node.js, PostgreSQL, Docker" 
                    delay={0.6}
                    className="mt-12" 
                  />
                  <FeatureCard 
                    icon={Palette} 
                    title="Design" 
                    desc="Figma, UI/UX, Animation" 
                    delay={0.7} 
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Quick Stats/Trusted By Section would go here */}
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

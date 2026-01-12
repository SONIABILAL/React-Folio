import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";
import { ExternalLink, Github, Folder, Layers, Sparkles, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    id: 1,
    title: "E-Commerce Experience",
    description: "A professional online store featuring a seamless shopping journey, product filtering, and responsive design optimized for all devices.",
    tags: ["React", "JavaScript", "Tailwind CSS"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 2,
    title: "AI-Enhanced Portfolio",
    description: "A modern developer portfolio utilizing prompt engineering for dynamic content and intelligent UI components.",
    tags: ["Next.js", "TypeScript", "Tailwind", "AI"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 3,
    title: "Corporate SaaS UI",
    description: "Enterprise-grade dashboard with focus on data visualization, user management, and streamlined workflows.",
    tags: ["React", "TypeScript", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 4,
    title: "Portfolio Case Study",
    description: "Deep dive into the architectural decisions and design process behind building high-performance web applications.",
    tags: ["Case Study", "Design", "Research"],
    image: "https://images.unsplash.com/photo-1554224155-984b259556d1?auto=format&fit=crop&q=80&w=800",
    demoUrl: "#",
    repoUrl: "#"
  }
];

export default function Projects() {
  return (
    <PageTransition>
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-20 pt-24 md:pt-32">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Work & <span className="text-primary">Projects</span></h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Exploring the intersection of code and design through diverse digital solutions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {/* Case Study Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20 p-8 md:p-12 rounded-3xl bg-muted/50 border border-border/50"
          >
            <div className="max-w-3xl mx-auto text-center">
               <div className="inline-flex p-3 rounded-2xl bg-primary/10 text-primary mb-6">
                 <Sparkles className="w-6 h-6" />
               </div>
               <h2 className="text-3xl font-bold mb-6">Case Study: Architectural Excellence</h2>
               <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                 Building modern web applications requires more than just code. It involves careful planning, component-driven architecture, and performance optimization. My approach focuses on creating scalable systems that provide exceptional user experiences while maintaining technical integrity.
               </p>
               <Button className="font-semibold shadow-lg">Read Full Case Study</Button>
            </div>
          </motion.section>

          {/* Future Projects Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Rocket className="w-4 h-4" /> Coming Soon
            </div>
            <h2 className="text-3xl font-bold mb-10">Future Projects</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 opacity-60">
               <FutureProjectCard title="Web3 Dashboard" category="Blockchain" />
               <FutureProjectCard title="AI Content Engine" category="Artificial Intelligence" />
               <FutureProjectCard title="Mobile Fitness App" category="React Native" />
            </div>
          </motion.section>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group rounded-2xl bg-card border border-border/50 overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 flex flex-col h-full"
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
          <a href={project.demoUrl} target="_blank" rel="noreferrer">
            <Button className="font-semibold shadow-lg">
              <ExternalLink className="w-4 h-4 mr-2" /> Live Demo
            </Button>
          </a>
          <a href={project.repoUrl} target="_blank" rel="noreferrer">
            <Button variant="secondary" className="font-semibold shadow-lg">
              <Github className="w-4 h-4 mr-2" /> Code
            </Button>
          </a>
        </div>
      </div>
      
      <div className="p-6 md:p-8 flex-1 flex flex-col">
        <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-muted-foreground mb-6 line-clamp-3 flex-1">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span 
              key={tag} 
              className="px-3 py-1 rounded-full bg-primary/5 text-primary text-[10px] font-bold uppercase tracking-wider border border-primary/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function FutureProjectCard({ title, category }: { title: string, category: string }) {
  return (
    <div className="p-6 rounded-2xl bg-card/50 border border-border/50 text-left border-dashed">
      <h4 className="font-bold text-lg mb-1">{title}</h4>
      <p className="text-primary text-xs font-medium">{category}</p>
    </div>
  );
}

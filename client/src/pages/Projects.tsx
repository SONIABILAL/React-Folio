import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";
import { ExternalLink, Github, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock data - would typically come from an API or database
const projects = [
  {
    id: 1,
    title: "E-Commerce Dashboard",
    description: "A comprehensive analytics dashboard for online retailers with real-time data visualization and inventory management.",
    tags: ["React", "TypeScript", "Recharts", "Supabase"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 2,
    title: "Task Management App",
    description: "Collaborative task manager with real-time updates, drag-and-drop interface, and team workspaces.",
    tags: ["Next.js", "Prisma", "Socket.io", "Tailwind"],
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 3,
    title: "AI Content Generator",
    description: "SaaS platform leveraging OpenAI's GPT models to help marketers generate blog posts and social media copy.",
    tags: ["OpenAI API", "React", "Node.js", "Stripe"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 4,
    title: "Finance Tracker",
    description: "Personal finance application with budget planning, expense categorization, and monthly reports.",
    tags: ["Vue.js", "Firebase", "Chart.js"],
    image: "https://images.unsplash.com/photo-1554224155-984b259556d1?auto=format&fit=crop&q=80&w=800",
    demoUrl: "#",
    repoUrl: "#"
  }
];

export default function Projects() {
  return (
    <PageTransition>
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Featured Projects</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A collection of projects that showcase my passion for design and development.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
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
        {/* Descriptive alt for image accessibility */}
        {/* Project screenshot showing interface */}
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
              className="px-3 py-1 rounded-full bg-primary/5 text-primary text-xs font-medium border border-primary/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

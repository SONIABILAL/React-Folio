import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";
import { 
  Code2, 
  Layout, 
  Database, 
  Wrench, 
  Smartphone,
  Server,
  PenTool,
  Cpu,
  Zap
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Layout,
    description: "Building responsive, modern user interfaces with the latest frameworks and tools.",
    skills: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"]
  },
  {
    title: "Backend & Database",
    icon: Server,
    description: "Creating robust server-side logic and efficient data management systems.",
    skills: ["Python", "PostgreSQL", "Node.js", "REST APIs", "Database Design", "Supabase"]
  },
  {
    title: "Design & Creative",
    icon: PenTool,
    description: "Designing beautiful digital assets and user-centric interfaces.",
    skills: ["Figma", "Canva", "UI/UX Design", "Wireframing", "Prototyping", "Graphic Design"]
  },
  {
    title: "Development Tools",
    icon: Wrench,
    description: "Essential tools that streamline the development workflow.",
    skills: ["GitHub", "VS Code", "Terminal", "NPM/Bun", "DevTools", "Git Version Control"]
  },
  {
    title: "Soft Skills",
    icon: Zap,
    description: "Interpersonal qualities that enhance professional collaboration.",
    skills: ["Communication", "Problem Solving", "Time Management", "Detail Oriented", "Fast Learning", "Adaptability"]
  },
  {
    title: "Future Tech",
    icon: Cpu,
    description: "Exploring cutting-edge technologies to stay ahead in the field.",
    skills: ["Prompt Engineering", "AI Integration", "Cloud Concepts", "Web Performance", "SEO Best Practices"]
  }
];

export default function Skills() {
  return (
    <PageTransition>
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-20 pt-24 md:pt-32">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Expertise & <span className="text-primary">Skills</span></h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit tailored for modern web development, design, and technical problem-solving.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <SkillCard 
                key={category.title} 
                category={category} 
                index={index} 
              />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}

function SkillCard({ category, index }: { category: typeof skillCategories[0], index: number }) {
  const Icon = category.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card border border-border/50 rounded-2xl p-8 hover:border-primary/50 transition-all group shadow-lg hover:shadow-2xl hover:shadow-primary/5 h-full flex flex-col"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
          <Icon className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-display font-bold">{category.title}</h2>
      </div>
      
      <p className="text-muted-foreground text-sm mb-6 flex-1">
        {category.description}
      </p>
      
      <div className="flex flex-wrap gap-2 mt-auto">
        {category.skills.map((skill) => (
          <span 
            key={skill}
            className="px-3 py-1.5 rounded-lg bg-secondary text-secondary-foreground text-xs font-semibold border border-border/50 hover:border-primary/30 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

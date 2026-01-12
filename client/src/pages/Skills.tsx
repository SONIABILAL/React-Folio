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
  Server
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Layout,
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion", "Vue.js", "Redux", "HTML5/CSS3"]
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "Python", "PostgreSQL", "GraphQL", "Redis", "MongoDB", "Prisma"]
  },
  {
    title: "DevOps & Tools",
    icon: Wrench,
    skills: ["Git", "Docker", "AWS", "CI/CD", "Linux", "Nginx", "Jest", "Webpack"]
  },
  {
    title: "Mobile & Other",
    icon: Smartphone,
    skills: ["React Native", "Flutter", "Figma", "UI/UX Design", "SEO", "Web Accessibility"]
  }
];

export default function Skills() {
  return (
    <PageTransition>
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Technical Skills</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive toolkit that enables me to build scalable and robust applications from the ground up.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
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
      className="bg-card border border-border/50 rounded-2xl p-8 hover:border-primary/50 transition-colors group shadow-lg"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
          <Icon className="w-6 h-6" />
        </div>
        <h2 className="text-2xl font-display font-bold">{category.title}</h2>
      </div>
      
      <div className="flex flex-wrap gap-3">
        {category.skills.map((skill) => (
          <span 
            key={skill}
            className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium border border-border/50 hover:border-primary/30 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

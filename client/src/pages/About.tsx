import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";
import { Calendar, Briefcase, GraduationCap, Wrench, Sparkles, Code2, Figma, PenTool } from "lucide-react";

export default function About() {
  return (
    <PageTransition>
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-20 pt-24 md:pt-32">
        <div className="max-w-5xl mx-auto">
          {/* Professional Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-20 grid md:grid-cols-[1fr_2fr] gap-12 items-start"
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-muted shadow-2xl">
               <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                 <Code2 className="w-20 h-20 text-primary opacity-50" />
               </div>
               {/* Image placeholder for Sonia Bilal */}
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">About <span className="text-primary">Sonia Bilal</span></h1>
              <div className="prose prose-lg dark:prose-invert text-muted-foreground">
                <p className="lead text-xl text-foreground font-medium mb-6">
                  I'm a dedicated Frontend Developer with a keen eye for design and a passion for creating impactful digital experiences.
                </p>
                <p className="mb-4">
                  With a solid foundation in HTML, CSS, and JavaScript, I specialize in building modern web applications using React and Next.js. I believe in writing clean, maintainable code and building interfaces that are not just beautiful, but also accessible and intuitive.
                </p>
                <p>
                  My toolkit includes everything from TypeScript and Tailwind CSS to design tools like Figma and Canva. I'm constantly learning and exploring new technologies to stay at the forefront of web development.
                </p>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 mb-20">
            {/* Experience Timeline */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-10">
                <Briefcase className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-display font-bold">Professional Timeline</h2>
              </div>
              
              <div className="space-y-10 border-l-2 border-primary/30 ml-3 pl-8 relative">
                <TimelineItem 
                  role="Frontend Developer"
                  company="Independent Projects"
                  period="2025 - Present"
                  description="Building responsive and accessible web applications for diverse clients. Focus on React and modern CSS architectures."
                />
                <TimelineItem 
                  role="Web Design & Development"
                  company="Freelance"
                  period="2024 - 2025"
                  description="Initial steps into web development, focusing on static sites, responsive design, and UI/UX fundamentals."
                />
              </div>
            </motion.div>

            {/* Education / Learning Journey */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-10">
                <GraduationCap className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-display font-bold">Learning Journey</h2>
              </div>
              
              <div className="space-y-10 border-l-2 border-primary/30 ml-3 pl-8 relative">
                <TimelineItem 
                  role="Advanced Web Technologies"
                  company="Continuous Self-Learning"
                  period="2024 - 2026"
                  description="Mastering Next.js, TypeScript, PostgreSQL, and Prompt Engineering through specialized courses and hands-on projects."
                />
                <TimelineItem 
                  role="Foundation in IT"
                  company="Academic Studies"
                  period="Completed"
                  description="Gained fundamental understanding of computer systems and logic, laying the groundwork for software development."
                />
              </div>
            </motion.div>
          </div>

          {/* Tools & Technologies */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
             <h2 className="text-3xl font-bold mb-10 text-center flex items-center justify-center gap-3">
               <Wrench className="text-primary" /> Tools & Technologies
             </h2>
             <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <ToolCard icon={Code2} title="Development" items={["VS Code", "GitHub", "Terminal"]} />
                <ToolCard icon={Figma} title="Design" items={["Figma", "Canva", "Adobe CC"]} />
                <ToolCard icon={Briefcase} title="Management" items={["Notion", "Trello", "Slack"]} />
                <ToolCard icon={Sparkles} title="AI & Future" items={["LLMs", "Claude", "ChatGPT"]} />
             </div>
          </motion.section>

          {/* Personal Strengths */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="py-16 px-8 rounded-3xl bg-muted/50 border border-border/50 text-center"
          >
             <h2 className="text-3xl font-bold mb-10">Personal Strengths</h2>
             <div className="flex flex-wrap justify-center gap-6">
                {["Problem Solving", "Detail Oriented", "Fast Learner", "Creative Thinking", "Communication", "Team Collaboration"].map(strength => (
                  <div key={strength} className="px-6 py-3 rounded-full bg-card border border-primary/20 text-foreground font-medium shadow-sm">
                    {strength}
                  </div>
                ))}
             </div>
          </motion.section>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}

function TimelineItem({ role, company, period, description }: { role: string, company: string, period: string, description: string }) {
  return (
    <div className="relative">
      <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary shadow-[0_0_10px_rgba(237,175,28,0.5)]" />
      <h3 className="font-bold text-xl">{role}</h3>
      <div className="flex items-center gap-2 text-sm text-primary font-medium mb-3">
        <span>{company}</span>
        <span>•</span>
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3" /> {period}
        </span>
      </div>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}

function ToolCard({ icon: Icon, title, items }: { icon: any, title: string, items: string[] }) {
  return (
    <div className="p-6 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-colors shadow-lg">
      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 text-primary">
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-bold mb-3">{title}</h3>
      <ul className="space-y-1">
        {items.map(item => (
          <li key={item} className="text-sm text-muted-foreground">• {item}</li>
        ))}
      </ul>
    </div>
  );
}

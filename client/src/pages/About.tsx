import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";
import { Calendar, Briefcase, GraduationCap } from "lucide-react";

export default function About() {
  return (
    <PageTransition>
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">About Me</h1>
            <div className="prose prose-lg dark:prose-invert text-muted-foreground">
              <p className="lead text-xl text-foreground font-medium mb-4">
                I'm a creative developer with a passion for building beautiful, functional, and accessible web applications.
              </p>
              <p className="mb-4">
                With over 5 years of experience in full-stack development, I've had the privilege of working with
                diverse teams and technologies. My journey started with simple HTML/CSS sites and has evolved into
                architecting complex cloud-native applications.
              </p>
              <p>
                When I'm not coding, you can find me exploring new coffee shops, hiking trails, or contributing
                to open-source projects. I believe in continuous learning and sharing knowledge with the community.
              </p>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <Briefcase className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-display font-bold">Experience</h2>
              </div>
              
              <div className="space-y-8 border-l-2 border-border ml-3 pl-8 relative">
                <TimelineItem 
                  role="Senior Frontend Engineer"
                  company="TechCorp Inc."
                  period="2021 - Present"
                  description="Leading the frontend team in rebuilding the core product dashboard using React and GraphQL."
                />
                <TimelineItem 
                  role="Full Stack Developer"
                  company="Creative Agency"
                  period="2019 - 2021"
                  description="Developed award-winning marketing sites and e-commerce platforms for global brands."
                />
                <TimelineItem 
                  role="Junior Developer"
                  company="StartupX"
                  period="2018 - 2019"
                  description="Collaborated on MVP development using Vue.js and Firebase."
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-center gap-3 mb-8">
                <GraduationCap className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-display font-bold">Education</h2>
              </div>
              
              <div className="space-y-8 border-l-2 border-border ml-3 pl-8 relative">
                <TimelineItem 
                  role="Master in Computer Science"
                  company="Tech University"
                  period="2016 - 2018"
                  description="Specialized in Human-Computer Interaction and Software Engineering."
                />
                <TimelineItem 
                  role="Bachelor in Information Technology"
                  company="State College"
                  period="2012 - 2016"
                  description="Graduated with honors. Lead of the university coding club."
                />
              </div>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}

function TimelineItem({ role, company, period, description }: { role: string, company: string, period: string, description: string }) {
  return (
    <div className="relative">
      <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary" />
      <h3 className="font-bold text-lg">{role}</h3>
      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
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

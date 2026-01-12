import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { PageTransition } from "@/components/PageTransition";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api, type InsertMessage } from "@shared/routes";
import { useSubmitContact } from "@/hooks/use-contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Mail, MapPin, Phone, Send, MessageSquare, Briefcase } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function Contact() {
  const form = useForm<InsertMessage>({
    resolver: zodResolver(api.contact.submit.input),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const submitContact = useSubmitContact();

  const onSubmit = (data: InsertMessage) => {
    submitContact.mutate(data, {
      onSuccess: () => {
        form.reset();
      },
    });
  };

  return (
    <PageTransition>
      <Navigation />
      <main className="flex-1 container mx-auto px-4 py-12 md:py-20 pt-24 md:pt-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Let's <span className="text-primary">Connect</span></h1>
              <p className="text-xl text-muted-foreground mb-12">
                I'm currently looking for new opportunities and collaborations. 
                Whether you have a question or just want to say hi, I'll try my best to get back to you!
              </p>

              <div className="space-y-6">
                <ContactInfo 
                  icon={Mail} 
                  label="Email" 
                  value="soniabilal131358@gmail.com" 
                  href="mailto:soniabilal131358@gmail.com" 
                />
                <ContactInfo 
                  icon={Phone} 
                  label="Phone & WhatsApp" 
                  value="03176153106" 
                  href="tel:03176153106" 
                />
                <ContactInfo 
                  icon={SiWhatsapp} 
                  label="WhatsApp Direct" 
                  value="Click to Chat" 
                  href="https://wa.me/03176153106"
                  primary
                />
                <ContactInfo 
                  icon={Briefcase} 
                  label="Availability" 
                  value="Open for Frontend Projects" 
                />
              </div>

              {/* Call-to-Action Section */}
              <div className="mt-12 p-8 rounded-2xl bg-primary/5 border border-primary/10">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <MessageSquare className="text-primary" /> Why collaborate?
                </h3>
                <p className="text-muted-foreground text-sm">
                  I focus on delivering high-quality, responsive designs using the latest tech stack. 
                  Let's turn your ideas into functional digital reality.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-card border border-border/50 rounded-2xl p-6 md:p-8 shadow-xl"
            >
              <h2 className="text-2xl font-display font-bold mb-6">Send a Message</h2>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your Name" 
                            className="bg-background/50 h-12 border-border/50 focus:border-primary" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="email@example.com" 
                            className="bg-background/50 h-12 border-border/50 focus:border-primary" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="How can I help you?" 
                            className="bg-background/50 min-h-[150px] resize-none border-border/50 focus:border-primary" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-12 text-base font-semibold shadow-lg shadow-primary/20"
                    disabled={submitContact.isPending}
                  >
                    {submitContact.isPending ? (
                      "Sending..."
                    ) : (
                      <>
                        Send Message <Send className="ml-2 w-4 h-4" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </PageTransition>
  );
}

function ContactInfo({ icon: Icon, label, value, href, primary }: { icon: any, label: string, value: string, href?: string, primary?: boolean }) {
  const content = (
    <div className={`flex items-start gap-4 p-4 rounded-xl transition-all duration-300 ${primary ? 'bg-primary/10 border border-primary/20 hover:bg-primary/20' : 'hover:bg-muted/50 border border-transparent'}`}>
      <div className={`p-3 rounded-lg ${primary ? 'bg-primary text-white' : 'bg-primary/10 text-primary'}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div>
        <h3 className="font-medium text-muted-foreground text-xs uppercase tracking-wider mb-1">{label}</h3>
        <p className={`font-display font-semibold ${primary ? 'text-primary' : ''}`}>{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block" target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>
        {content}
      </a>
    );
  }

  return content;
}

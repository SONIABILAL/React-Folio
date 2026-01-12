import { Github, Twitter, Linkedin, Mail, Phone, MessageSquare } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border/40 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="text-center md:text-left">
            <h3 className="font-display font-bold text-xl mb-4 text-primary">Sonia Bilal</h3>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto md:mx-0">
              Frontend Developer specializing in building modern, accessible, and high-performance web applications.
            </p>
          </div>

          <div className="text-center">
            <h3 className="font-display font-bold text-lg mb-4">Contact Details</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center justify-center gap-2">
                <Mail className="w-4 h-4 text-primary" /> soniabilal131358@gmail.com
              </li>
              <li className="flex items-center justify-center gap-2">
                <Phone className="w-4 h-4 text-primary" /> 03176153106
              </li>
              <li className="flex items-center justify-center gap-2">
                <SiWhatsapp className="w-4 h-4 text-primary" /> 03176153106
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-end gap-6">
            <h3 className="font-display font-bold text-lg">Social Links</h3>
            <div className="flex items-center gap-4">
              <SocialLink href="https://github.com" icon={Github} label="GitHub" />
              <SocialLink href="https://linkedin.com" icon={Linkedin} label="LinkedIn" />
              <SocialLink href="https://wa.me/03176153106" icon={SiWhatsapp} label="WhatsApp" />
              <SocialLink href="mailto:soniabilal131358@gmail.com" icon={Mail} label="Email" />
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border/20 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Sonia Bilal. Built with passion and code.
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon: Icon, label }: { href: string; icon: any; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="p-3 rounded-xl bg-background border border-border/50 text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 shadow-sm"
      aria-label={label}
    >
      <Icon className="w-5 h-5" />
    </a>
  );
}

import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Menu, X, Code2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="bg-primary/10 p-2.5 rounded-2xl group-hover:bg-primary/20 transition-all duration-500 group-hover:rotate-12">
              <Code2 className="w-6 h-6 text-primary" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-[#f4c44d]">
              Sonia Bilal
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <div className={`nav-link-premium cursor-pointer text-sm tracking-wide ${location === item.href ? 'active' : ''}`}>
                  {item.label}
                </div>
              </Link>
            ))}
            
            <Link href="/contact">
              <Button className="btn-premium">
                Let's Talk
              </Button>
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-muted-foreground hover:text-primary transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <motion.div
        initial={false}
        animate={isOpen ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        className="md:hidden overflow-hidden bg-black/95 backdrop-blur-2xl border-b border-white/10"
      >
        <div className="px-6 pt-2 pb-8 space-y-2">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div
                className={`block px-4 py-4 rounded-2xl text-base font-medium transition-all ${
                  location === item.href
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-white/10 hover:text-primary"
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </div>
            </Link>
          ))}
          <Link href="/contact">
            <Button className="w-full btn-premium mt-4 py-6" onClick={() => setIsOpen(false)}>
              Let's Talk
            </Button>
          </Link>
        </div>
      </motion.div>
    </nav>
  );
}

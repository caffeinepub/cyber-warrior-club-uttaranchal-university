import { Heart, MapPin, Mail, Phone } from 'lucide-react';
import { SiGithub, SiX, SiLinkedin, SiInstagram } from 'react-icons/si';
import { Link } from '@tanstack/react-router';

export default function Footer() {
  return (
    <footer className="border-t border-border/30 glass-panel">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/generated/cwc-logo.dim_512x512.png"
                alt="Cyber Warrior Club"
                className="h-10 w-10"
              />
              <div>
                <div className="text-base font-bold">Cyber Warrior Club</div>
                <div className="text-xs text-muted-foreground">Uttaranchal University</div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Uttaranchal University's premier cybersecurity club dedicated to learning, practicing, and promoting cybersecurity awareness and skills.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/writeups" className="text-muted-foreground hover:text-primary transition-colors">
                  Writeups
                </Link>
              </li>
              <li>
                <Link to="/resources" className="text-muted-foreground hover:text-primary transition-colors">
                  Resources
                </Link>
              </li>
              <li>
                <Link to="/doubts" className="text-muted-foreground hover:text-primary transition-colors">
                  Doubts Forum
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-muted-foreground hover:text-primary transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/news" className="text-muted-foreground hover:text-primary transition-colors">
                  Cyber News
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Connect</h3>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>Cyber Lab, IT Building<br />Uttaranchal University, Dehradun</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <a href="mailto:cyberwarrior@uuac.in" className="hover:text-primary transition-colors">
                  cyberwarrior@uuac.in
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+91 9876543210</span>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <a
                href="#"
                className="p-2.5 rounded-lg glass-panel hover:bg-primary/20 hover:border-primary/50 transition-all"
                aria-label="GitHub"
              >
                <SiGithub className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-lg glass-panel hover:bg-primary/20 hover:border-primary/50 transition-all"
                aria-label="X (Twitter)"
              >
                <SiX className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-lg glass-panel hover:bg-primary/20 hover:border-primary/50 transition-all"
                aria-label="LinkedIn"
              >
                <SiLinkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="p-2.5 rounded-lg glass-panel hover:bg-primary/20 hover:border-primary/50 transition-all"
                aria-label="Instagram"
              >
                <SiInstagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-border/30 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1.5 flex-wrap">
            © 2026. Built with <Heart className="h-4 w-4 text-primary fill-primary" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

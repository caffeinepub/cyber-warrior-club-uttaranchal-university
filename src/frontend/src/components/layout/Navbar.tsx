import { useState } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Menu, X, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import LoginButton from '../auth/LoginButton';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAdmin } = useAuth();
  const navigate = useNavigate();

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/writeups', label: 'Writeups' },
    { to: '/resources', label: 'Resources' },
    { to: '/doubts', label: 'Doubts' },
    { to: '/events', label: 'Events' },
    { to: '/news', label: 'News' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/30 glass-panel-strong">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <img
                src="/assets/generated/cwc-logo.dim_512x512.png"
                alt="Cyber Warrior Club"
                className="h-10 w-10"
              />
              <div className="hidden sm:block">
                <div className="text-base font-bold leading-tight">Cyber Warrior Club</div>
                <div className="text-xs text-muted-foreground">Uttaranchal University</div>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-accent/50 rounded-md transition-all"
                  activeProps={{ className: 'text-foreground bg-accent/70' }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isAdmin && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate({ to: '/admin' })}
                className="gap-2 hover:bg-accent/50"
              >
                <Shield className="h-4 w-4" />
                Admin
              </Button>
            )}
            <LoginButton />
          </div>

          <button
            className="md:hidden p-2 hover:bg-accent/50 rounded-md transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 space-y-2 border-t border-border/30">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="block px-3 py-2 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-accent/50 rounded-md transition-all"
                activeProps={{ className: 'text-foreground bg-accent/70' }}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {isAdmin && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  navigate({ to: '/admin' });
                  setIsOpen(false);
                }}
                className="w-full justify-start gap-2 hover:bg-accent/50"
              >
                <Shield className="h-4 w-4" />
                Admin Dashboard
              </Button>
            )}
            <div className="pt-2">
              <LoginButton />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

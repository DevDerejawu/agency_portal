import Link from 'next/link';
import { Sparkles, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa'; 

import { Container } from '@/app/components/ui/Container';
import { cn } from '@/app/lib/utils';

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const navigation = {
    product: [
      { label: 'Packages', href: '#pricing' },
      { label: 'Features', href: '#features' },
      { label: 'How It Works', href: '#how-it-works' },
    ],
    support: [
      { label: 'Help Center', href: '/about' },
      { label: 'Contact Us', href: '/about' },
      { label: 'FAQs', href: '#faqs' }
    ],
    legal: [
      { label: 'Privacy Policy & Terms', href: '/privacy-and-terms' },
      { label: 'Refund Policy', href: '/refund' }
    ],
  };

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/devderejawu', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://linkedin.com/in/devderejawu', label: 'LinkedIn' },
  ];

  return (
    <footer className={cn('border-t border-border bg-card', className)}>
      <Container>
        {/* Main Footer */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <span className="text-xl font-bold">
                <span className="gradient-text">Agency</span>
                <span className="text-foreground">Portal</span>
              </span>
            </Link>
            
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
  Build a professional online presence for your digital marketing agency.
  Showcase your services, gain client trust, and start your journey as an
  Ethiopian founder with a modern website.
</p>
            
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a href="mailto:devderejawu@gmail.com" className="hover:text-foreground transition-colors">
                  devderejawu@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>Bahir Dar, Ethiopia</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-2 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Product</h4>
            <ul className="space-y-3">
              {navigation.product.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Support</h4>
            <ul className="space-y-3">
              {navigation.support.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Legal</h4>
            <ul className="space-y-3">
              {navigation.legal.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border py-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <span>
            © {currentYear} AgencyPortal. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">Made with ❤️ in Ethiopia</span>
            <span className="hidden sm:inline">|</span>
            <span className="flex items-center gap-1">
              <span className="inline-block h-2 w-2 rounded-full bg-green-500" />
              All systems operational
            </span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
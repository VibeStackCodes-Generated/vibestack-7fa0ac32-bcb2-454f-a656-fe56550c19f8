import { FadeIn } from './FadeIn';
import { Heart } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Resources', href: '#resources' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="py-16 bg-foreground/[0.03]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col items-center text-center">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="w-9 h-9 rounded-full bg-sage/15 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-sage" fill="currentColor">
                  <path d="M12 4C10 4, 6 6, 6 10C6 15, 12 20, 12 20C12 20, 18 15, 18 10C18 6, 14 4, 12 4Z" opacity="0.7"/>
                  <path d="M10 9Q12 7, 14 9Q15 11, 12 14Q9 11, 10 9Z" fill="hsl(40 30% 97%)"/>
                </svg>
              </div>
              <span className="font-serif text-xl font-medium text-foreground">Elena Hartwell</span>
            </a>
            <p className="text-warm-light max-w-md mb-8 leading-relaxed">
              Compassionate mental wellness coaching rooted in science, guided by heart.
            </p>
            <div className="flex flex-wrap justify-center gap-6 mb-10">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-warm-light hover:text-sage transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <Separator className="max-w-xs mx-auto mb-8 bg-border/60" />
            <p className="text-sm text-warm-light flex items-center gap-1">
              Made with <Heart className="w-3.5 h-3.5 text-sage fill-sage" /> in Portland, OR
            </p>
            <p className="text-xs text-warm-light/60 mt-2">
              © {new Date().getFullYear()} Elena Hartwell Wellness. All rights reserved.
            </p>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}

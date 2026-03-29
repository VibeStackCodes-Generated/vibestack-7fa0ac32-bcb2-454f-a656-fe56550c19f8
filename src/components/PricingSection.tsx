import { FadeIn } from './FadeIn';
import { SectionHeading } from './SectionHeading';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const packages = [
  {
    name: 'Discovery',
    price: '$120',
    period: 'per session',
    description: 'Perfect for exploring whether coaching is right for you.',
    features: [
      '60-minute coaching session',
      'Personalized action plan',
      'Email support between sessions',
      'Resource recommendations',
    ],
    highlight: false,
    cta: 'Get Started',
  },
  {
    name: 'Transformation',
    price: '$850',
    period: '8-week program',
    description: 'A deep, structured journey for lasting change.',
    features: [
      '8 weekly 75-minute sessions',
      'Custom mindfulness toolkit',
      'Unlimited messaging support',
      'Progress tracking & journaling',
      'Guided meditation recordings',
      'Mid-program assessment',
    ],
    highlight: true,
    cta: 'Most Popular',
  },
  {
    name: 'Renewal',
    price: '$1,800',
    period: '3-month intensive',
    description: 'Comprehensive support for deep burnout recovery.',
    features: [
      '12 weekly 90-minute sessions',
      'Nervous system regulation plan',
      'Priority scheduling & support',
      'Lifestyle & boundary audit',
      'Partner/family session included',
      'Post-program follow-up call',
    ],
    highlight: false,
    cta: 'Learn More',
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 lg:py-32 bg-white/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Investment"
          title="Packages designed for your journey"
          subtitle="Investing in your mental wellness is one of the most meaningful things you can do. Every package begins with a free 20-minute discovery call."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {packages.map((pkg, i) => (
            <FadeIn key={pkg.name} delay={i * 0.15}>
              <Card
                className={`rounded-2xl h-full transition-all duration-500 ${
                  pkg.highlight
                    ? 'border-sage/30 bg-sage/[0.03] shadow-lg shadow-sage/10 ring-1 ring-sage/20 scale-[1.02]'
                    : 'border-border/50 bg-cream/80 hover:shadow-lg'
                }`}
              >
                <CardContent className="p-8 lg:p-10">
                  {pkg.highlight && (
                    <span className="inline-block text-xs font-semibold tracking-wider uppercase bg-sage/10 text-sage px-3 py-1 rounded-full mb-4">
                      Recommended
                    </span>
                  )}
                  <h3 className="font-serif text-2xl font-medium text-foreground">
                    {pkg.name}
                  </h3>
                  <div className="mt-4 mb-2">
                    <span className="font-serif text-4xl font-semibold text-foreground">{pkg.price}</span>
                    <span className="text-warm-light ml-2 text-sm">/ {pkg.period}</span>
                  </div>
                  <p className="text-warm-light text-sm mb-8">{pkg.description}</p>
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-sage flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    className={`w-full rounded-full py-6 font-medium transition-all duration-300 ${
                      pkg.highlight
                        ? 'bg-sage hover:bg-sage-dark text-white shadow-md shadow-sage/20'
                        : 'bg-foreground/5 hover:bg-foreground/10 text-foreground'
                    }`}
                  >
                    <a href="#contact">{pkg.cta}</a>
                  </Button>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

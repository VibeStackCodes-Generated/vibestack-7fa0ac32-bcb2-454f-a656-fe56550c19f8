import { FadeIn } from './FadeIn';
import { SectionHeading } from './SectionHeading';
import { Card, CardContent } from '@/components/ui/card';
import { Brain, Leaf, Flame, Compass, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: Brain,
    title: 'Stress Management',
    description: 'Learn practical, science-backed techniques to regulate your nervous system, set healthy boundaries, and respond to life\'s pressures with clarity instead of overwhelm.',
    color: 'bg-sage/10 text-sage',
  },
  {
    icon: Leaf,
    title: 'Mindfulness Coaching',
    description: 'Develop a sustainable mindfulness practice tailored to your lifestyle. From breathwork to body scans, discover the tools that help you stay grounded and present.',
    color: 'bg-lavender/50 text-lavender-dark',
  },
  {
    icon: Flame,
    title: 'Burnout Recovery',
    description: 'Rebuild your energy, passion, and sense of purpose after burnout. We\'ll work together to create sustainable rhythms that honor your needs and capacity.',
    color: 'bg-amber-100/60 text-amber-700',
  },
  {
    icon: Compass,
    title: 'Life Transitions',
    description: 'Navigate major life changes — career shifts, relationship transitions, loss, or new beginnings — with courage, self-compassion, and a clear sense of direction.',
    color: 'bg-sage-light/60 text-sage-dark',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-white/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Services"
          title="How I can support you"
          subtitle="Every journey is unique. I offer personalized coaching across four core areas, each grounded in compassion and evidence-based practice."
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, i) => (
            <FadeIn key={service.title} delay={i * 0.1}>
              <Card className="group border-border/50 bg-cream/80 hover:bg-white hover:shadow-lg hover:shadow-sage/5 transition-all duration-500 cursor-pointer h-full rounded-2xl">
                <CardContent className="p-8 lg:p-10">
                  <div className={`w-14 h-14 rounded-2xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-foreground mb-4">
                    {service.title}
                  </h3>
                  <p className="text-warm-light leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sage font-medium text-sm group-hover:gap-3 transition-all duration-300"
                  >
                    Learn more <ArrowRight className="w-4 h-4" />
                  </a>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

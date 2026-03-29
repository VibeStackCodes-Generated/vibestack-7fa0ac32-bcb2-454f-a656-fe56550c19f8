import { FadeIn } from './FadeIn';
import { SectionHeading } from './SectionHeading';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Marketing Director',
    image: 'https://img.vibestack.site/s/professional%20woman%20headshot%20studio%20lighting/200/200',
    text: 'Elena helped me see that burnout wasn\'t a personal failure — it was a signal. Six months later, I\'ve completely redesigned my relationship with work and I\'ve never felt more alive.',
    rating: 5,
  },
  {
    name: 'James Okafor',
    role: 'Software Engineer',
    image: 'https://img.vibestack.site/s/professional%20man%20headshot%20studio%20lighting/200/200',
    text: 'I was skeptical about coaching, but Elena\'s approach is so grounded and practical. The mindfulness techniques she taught me have genuinely changed how I handle stress at work and at home.',
    rating: 5,
  },
  {
    name: 'Maria Chen',
    role: 'New Mother & Entrepreneur',
    image: 'https://img.vibestack.site/s/asian%20woman%20headshot%20studio%20lighting/200/200',
    text: 'Going through a major life transition while starting a business felt impossible. Elena held space for all of it — the fear, the excitement, the grief. She\'s a rare gift.',
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Testimonials"
          title="Words from those I've walked with"
          subtitle="Every story here represents a real journey of transformation. I'm honored to have been part of each one."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.15}>
              <Card className="border-border/50 bg-white/70 hover:bg-white hover:shadow-lg transition-all duration-500 h-full rounded-2xl">
                <CardContent className="p-8">
                  <Quote className="w-8 h-8 text-sage/20 mb-4" />
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-foreground leading-relaxed mb-6 text-[15px]">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-border/50">
                    <img
                      src={t.image}
                      alt={`${t.name}, ${t.role}`}
                      className="w-11 h-11 rounded-full object-cover"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-serif font-medium text-foreground">{t.name}</p>
                      <p className="text-sm text-warm-light">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

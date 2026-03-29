import { FadeIn } from './FadeIn';
import { Button } from '@/components/ui/button';

export function BannerCTA() {
  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <FadeIn>
          <div className="relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-sage/90 to-sage-dark/90" />
            <div className="absolute inset-0">
              <img
                src="https://img.vibestack.site/s/calm%20ocean%20waves%20sunset/1600/600"
                alt="Calm ocean waves at sunset"
                className="w-full h-full object-cover mix-blend-overlay opacity-40"
                loading="lazy"
              />
            </div>
            <div className="relative px-8 py-16 lg:px-16 lg:py-20 text-center">
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-white leading-tight mb-6">
                You deserve to feel at peace
              </h2>
              <p className="text-white/80 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
                The fact that you're here means something. Honor that curiosity. 
                Let's explore what's possible together.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-white text-sage hover:bg-white/90 rounded-full px-10 py-6 text-base font-medium shadow-xl transition-all duration-300"
              >
                <a href="#contact">Book Your Free Discovery Call</a>
              </Button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

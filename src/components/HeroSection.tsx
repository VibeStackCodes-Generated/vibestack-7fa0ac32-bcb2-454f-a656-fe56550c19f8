import { Button } from '@/components/ui/button';
import { FadeIn } from './FadeIn';
import { ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-sage-light/30 to-lavender/30" />
      <div className="absolute top-20 right-0 w-[600px] h-[600px] rounded-full bg-sage/5 blur-3xl" />
      <div className="absolute bottom-20 left-0 w-[400px] h-[400px] rounded-full bg-lavender/20 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 w-full py-32 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <FadeIn delay={0.2}>
              <span className="inline-block text-sm font-medium tracking-[0.2em] uppercase text-sage mb-6">
                Certified Wellness Coach
              </span>
            </FadeIn>
            <FadeIn delay={0.3}>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium text-foreground leading-[1.1] mb-6">
                Find your calm{' '}
                <span className="italic text-sage">within</span>
                <br />the chaos
              </h1>
            </FadeIn>
            <FadeIn delay={0.4}>
              <p className="text-lg lg:text-xl text-warm-light leading-relaxed max-w-lg mb-10">
                Compassionate, evidence-based coaching to help you navigate stress, 
                rediscover balance, and build a life that truly nourishes you.
              </p>
            </FadeIn>
            <FadeIn delay={0.5}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-sage hover:bg-sage-dark text-white rounded-full px-8 py-6 text-base font-medium transition-all duration-300 shadow-lg shadow-sage/20 hover:shadow-xl hover:shadow-sage/30"
                >
                  <a href="#contact">Book a Free Consultation</a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="rounded-full px-8 py-6 text-base font-medium border-sage/30 text-sage hover:bg-sage/5 transition-all duration-300"
                >
                  <a href="#services">Explore Services</a>
                </Button>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.4} direction="right" className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-sage/10 to-lavender/20 rounded-[2rem] blur-2xl" />
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-sage/10 aspect-[4/5]">
                <img
                  src="https://img.vibestack.site/s/wellness%20coach%20woman%20serene%20portrait/800/1000"
                  alt="Elena Hartwell, mental wellness coach, in a calm and welcoming setting"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-sage/15 flex items-center justify-center">
                    <span className="text-sage text-xl">✦</span>
                  </div>
                  <div>
                    <p className="font-serif font-medium text-foreground">500+</p>
                    <p className="text-sm text-warm-light">Lives transformed</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <a href="#about" className="text-sage/50 hover:text-sage transition-colors">
          <ArrowDown size={24} />
        </a>
      </motion.div>
    </section>
  );
}

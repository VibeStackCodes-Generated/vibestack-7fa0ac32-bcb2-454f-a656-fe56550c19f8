import { useState } from 'react';
import { FadeIn } from './FadeIn';
import { SectionHeading } from './SectionHeading';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success('Thank you! I\'ll be in touch within 24 hours.', {
      description: 'Check your email for a confirmation.',
    });
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionHeading
          label="Get in Touch"
          title="Begin your journey today"
          subtitle="Whether you're ready to book or just curious, I'd love to hear from you. Your first 20-minute discovery call is always free."
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <FadeIn className="lg:col-span-3">
            <Card className="border-border/50 bg-cream/80 rounded-2xl">
              <CardContent className="p-8 lg:p-10">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-sage/10 flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-8 h-8 text-sage" />
                    </div>
                    <h3 className="font-serif text-2xl font-medium text-foreground mb-3">
                      Message received
                    </h3>
                    <p className="text-warm-light max-w-md mx-auto">
                      Thank you for reaching out. I personally read every message and will respond within 24 hours. Take a deep breath — you've taken a beautiful first step.
                    </p>
                    <Button
                      onClick={() => setSubmitted(false)}
                      variant="outline"
                      className="mt-6 rounded-full border-sage/30 text-sage hover:bg-sage/5"
                    >
                      Send another message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-sm font-medium text-foreground">
                          First Name
                        </Label>
                        <Input
                          id="firstName"
                          placeholder="Sarah"
                          required
                          className="rounded-xl border-border/60 bg-white/60 focus:bg-white h-12 transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-sm font-medium text-foreground">
                          Last Name
                        </Label>
                        <Input
                          id="lastName"
                          placeholder="Mitchell"
                          required
                          className="rounded-xl border-border/60 bg-white/60 focus:bg-white h-12 transition-colors"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-foreground">
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="sarah@example.com"
                        required
                        className="rounded-xl border-border/60 bg-white/60 focus:bg-white h-12 transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="service" className="text-sm font-medium text-foreground">
                        I'm interested in...
                      </Label>
                      <Select>
                        <SelectTrigger className="rounded-xl border-border/60 bg-white/60 focus:bg-white h-12">
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="stress">Stress Management</SelectItem>
                          <SelectItem value="mindfulness">Mindfulness Coaching</SelectItem>
                          <SelectItem value="burnout">Burnout Recovery</SelectItem>
                          <SelectItem value="transitions">Life Transitions</SelectItem>
                          <SelectItem value="discovery">Free Discovery Call</SelectItem>
                          <SelectItem value="other">Not sure yet</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-medium text-foreground">
                        Your Message
                      </Label>
                      <Textarea
                        id="message"
                        placeholder="Tell me a little about what you're going through and what you're hoping to find..."
                        rows={5}
                        className="rounded-xl border-border/60 bg-white/60 focus:bg-white transition-colors resize-none"
                      />
                    </div>
                    <Button
                      type="submit"
                      className="w-full bg-sage hover:bg-sage-dark text-white rounded-full py-6 text-base font-medium shadow-lg shadow-sage/20 hover:shadow-xl transition-all duration-300"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                    <p className="text-center text-xs text-warm-light">
                      Your information is kept completely confidential.
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>
          </FadeIn>

          <div className="lg:col-span-2 space-y-6">
            <FadeIn delay={0.1}>
              <Card className="border-border/50 bg-sage/[0.04] rounded-2xl">
                <CardContent className="p-8">
                  <h3 className="font-serif text-xl font-medium text-foreground mb-6">
                    Other ways to connect
                  </h3>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-sage/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-sage" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Email</p>
                        <p className="text-sm text-warm-light">hello@elenahartwell.com</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-sage/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-sage" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Phone</p>
                        <p className="text-sm text-warm-light">(503) 555-0142</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-sage/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-sage" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">Location</p>
                        <p className="text-sm text-warm-light">Portland, OR — Virtual sessions worldwide</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={0.2}>
              <Card className="border-border/50 bg-lavender/20 rounded-2xl">
                <CardContent className="p-8">
                  <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                    Free Discovery Call
                  </h3>
                  <p className="text-warm-light text-sm leading-relaxed mb-4">
                    Not sure where to start? Book a complimentary 20-minute call. No pressure, no commitment — just a warm conversation about what you need.
                  </p>
                  <div className="flex items-center gap-2 text-sm text-sage font-medium">
                    <div className="w-2 h-2 rounded-full bg-sage animate-pulse" />
                    Available this week
                  </div>
                </CardContent>
              </Card>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="rounded-2xl overflow-hidden aspect-[4/3]">
                <img
                  src="https://img.vibestack.site/s/cozy%20therapy%20office%20plants/600/450"
                  alt="Elena's warm, plant-filled coaching space in Portland"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

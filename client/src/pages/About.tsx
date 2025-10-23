import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Heart, Lightbulb, Shield, Users, Rocket, Award, HandHeart } from "lucide-react";
import { Link } from "wouter";

export default function About() {
  const brandValues = [
    { icon: Heart, title: "Compassion", desc: "Prioritizing the human element in healthcare for patients and staff" },
    { icon: Lightbulb, title: "Innovation", desc: "Leveraging cutting-edge AI and modern strategies for transformative solutions" },
    { icon: Shield, title: "Integrity", desc: "Delivering measurable results with transparency and accountability" },
    { icon: Users, title: "Collaboration", desc: "Partnering with practices to build tailored, sustainable success" },
    { icon: Award, title: "Excellence", desc: "Striving for the highest standards in patient care, staff well-being, and operational efficiency" },
    { icon: Rocket, title: "Empowerment", desc: "Equipping leaders and teams with the tools and knowledge to thrive" },
    { icon: HandHeart, title: "Respect", desc: "Fostering environments where every individual feels valued and heard" },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-background via-background to-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Built by <span className="text-primary">Insiders</span>, Powered by <span className="text-accent">AI</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            PXC was born from two decades of direct experience within the demanding world of healthcare. We didn't just study the challenges—we lived them.
          </p>
        </div>
      </section>

      {/* Origin Story */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Origin Story: From Front Lines to Future-Forward
            </h2>
          </div>
          
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            <p className="text-lg leading-relaxed">
              <strong className="text-foreground">Patient eXperience Consulting (PXC)</strong> was born from two decades of direct experience within the demanding world of healthcare. Our founder, <strong className="text-foreground">Jennifer Radu</strong>, didn't just study the challenges; she lived them.
            </p>
            <p className="text-lg leading-relaxed">
              Having navigated the complexities of medical practices firsthand, she understood the deep-seated frustrations: the relentless staff turnover, the disheartening dip in patient satisfaction, the administrative overwhelm that steals precious time from patient care, and the pervasive threat of burnout.
            </p>
            <p className="text-lg leading-relaxed">
              This intimate understanding fueled a singular vision: <strong className="text-foreground">to transform these pain points into pathways for unparalleled success.</strong> PXC emerged as a beacon for practices seeking not just solutions, but a revolution in patient and staff experience, grounded in real-world insight and forward-thinking innovation.
            </p>
          </div>
        </div>
      </section>

      {/* Core Purpose */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                <span className="text-primary">Reclaiming Passion,</span> Redefining Practice
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="text-lg">
                  PXC exists to empower medical practice owners, managers, and decision-making physicians to <strong className="text-foreground">reclaim the passion</strong> that first drew them to healthcare.
                </p>
                <p className="text-lg">
                  Our purpose is to eradicate the cycle of inefficiency and dissatisfaction, replacing it with a thriving ecosystem where patients feel valued, staff feel supported, and leaders feel in control.
                </p>
                <p className="text-lg">
                  We believe that exceptional patient care and a flourishing practice are not mutually exclusive; <strong className="text-foreground">they are intrinsically linked.</strong>
                </p>
              </div>
            </div>
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p>
                  To empower healthcare practices to elevate their patient experience by delivering expert consulting services, focusing on analyzing and implementing best practices in patient care, ensuring a compassionate and seamless healthcare journey for every individual.
                </p>
                <p>
                  We are dedicated to transforming overwhelmed and retention-challenged practices into <strong className="text-primary">thriving, patient and staff-centric powerhouses.</strong>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Jennifer Radu */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Meet <span className="text-primary">Jennifer Radu</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Visionary Founder with 20+ Years of Healthcare Experience
            </p>
          </div>
          
          <Card>
            <CardContent className="pt-6">
              <div className="space-y-6">
                <p className="text-lg text-muted-foreground">
                  Jennifer Radu is a healthcare insider turned AI-integration strategist with over <strong className="text-foreground">two decades of hands-on medical practice management experience.</strong>
                </p>
                <div className="bg-accent/10 border-l-4 border-accent p-6 rounded-r-lg">
                  <p className="text-lg italic text-foreground mb-4">
                    "I started PXC after watching brilliant doctors burn out, talented staff walk out, and clinics lose heart."
                  </p>
                  <p className="text-muted-foreground">
                    "With my 20+ years in medicine—the last decade spent rebuilding practices as a clinician and turnaround strategist—I've made it my mission to give practice owners the real roadmap they never got in medical school. You deserve more than tools. You deserve a partner, a proven system, and a transformation that lasts."
                  </p>
                  <p className="text-sm text-muted-foreground mt-4">
                    — Jennifer Radu, Founder & CEO
                  </p>
                </div>
                <div className="grid sm:grid-cols-3 gap-4 pt-4">
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-3xl font-bold text-primary mb-2">20+</div>
                    <div className="text-sm text-muted-foreground">Years Experience</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-3xl font-bold text-primary mb-2">200+</div>
                    <div className="text-sm text-muted-foreground">Professionals Trained</div>
                  </div>
                  <div className="text-center p-4 bg-muted/50 rounded-lg">
                    <div className="text-3xl font-bold text-primary mb-2">30+</div>
                    <div className="text-sm text-muted-foreground">Practices Transformed</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Brand Values */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Our Core <span className="text-primary">Values</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              These principles guide every decision we make and every partnership we build
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {brandValues.map((value, i) => (
              <Card key={i} className="hover-elevate">
                <CardHeader>
                  <value.icon className="h-12 w-12 text-primary mb-4" />
                  <CardTitle>{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{value.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            The <span className="text-primary">PXC Edge</span>: AI-Fueled, People-Powered, Proven
          </h2>
          
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>People-First, AI-Powered</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                We use AI not to replace human connection, but to free it—eliminating bottlenecks and giving staff more time to care.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Hands-On Transformation</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                We don't hand you binders and disappear. We roll up our sleeves and implement alongside your team.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Rooted in Lived Experience</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Founded by Jennifer Radu, with over 20 years of hands-on medical practice management experience. We've lived the chaos firsthand—and we've built systems to replace it with clarity and growth.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Sustainable Excellence</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Our frameworks are designed to evolve with your practice, so improvements last. We build systems that run without you constantly managing them.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Transform Your Practice?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join the growing community of medical practices that have discovered the power of The Unified PX System™.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild data-testid="button-book-session-about">
              <Link href="/contact">
                <a>
                  Book Your Free Strategy Session
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild data-testid="button-learn-services">
              <Link href="/services">
                <a>Learn About Our Services</a>
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

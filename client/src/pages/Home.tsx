import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Users, TrendingUp, Award, Clock, Star } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="space-y-8">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              The Practice You <span className="text-primary">Deserve</span> Is Waiting
            </h1>
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              You didn't spend 11+ years in training to run a practice that drains your soul. You deserve a medical practice that grows through raving referrals, operates smoothly with engaged staff, generates prosperity, and gives you joy in serving patients you love.
            </p>
            <p className="text-lg text-foreground font-medium">
              That practice is possible. We'll show you exactly how to build it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button
                size="lg"
                className="text-lg px-8 py-6 h-auto"
                asChild
                data-testid="button-book-session-hero"
              >
                <a href="#book-session">
                  Book Your Free Puzzle Pyramid Strategy Session
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 h-auto bg-background/50 backdrop-blur"
                asChild
                data-testid="button-learn-system"
              >
                <Link href="/services">
                  <a>Learn About The Unified PX System™</a>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Defining Moment Section */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Does This Sound Familiar?
          </h2>
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="text-lg leading-relaxed mb-4">
              Dr. Sarah Martinez sat in her car in the practice parking lot, unable to go inside. It was 7:15 AM, and her first patient arrived at 7:30. She'd been in practice for 12 years. This should be the peak of her career—but instead, she was fighting back tears.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              The evening before, her practice manager had quit with two weeks' notice—the third manager in 18 months. That morning, her medical assistant had called in sick (again), and she'd woken to a one-star Google review from a patient angry about a 45-minute wait.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              Her husband had gently suggested she seemed burned out. Her daughter had asked, "Mommy, why do you always work?"
            </p>
            <p className="text-lg leading-relaxed font-semibold text-foreground">
              The worst part? She'd spent $180,000 on medical school and $250,000 starting the practice. She was a good doctor. Her patients got better. So why did it feel like everything was falling apart?
            </p>
          </div>
        </div>
      </section>

      {/* Universal Truth Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8">
            You're Not Alone. And <span className="text-primary">It's Not Your Fault.</span>
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
            If you're reading this, you probably understand Sarah's pain. You're a medical practice owner or leader who went into medicine to help people—not to manage staff drama, worry about online reviews, or feel trapped in your own practice.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              "You're clinically excellent but business-challenged",
              "You care deeply but feel overwhelmed constantly",
              "You're successful on paper but exhausted in reality",
              "You're working harder than ever but growth has plateaued",
            ].map((item, i) => (
              <div key={i} className="flex items-start space-x-3 p-4 rounded-md bg-card hover-elevate">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-foreground">{item}</p>
              </div>
            ))}
          </div>
          <div className="bg-accent/10 border border-accent/20 rounded-lg p-8">
            <p className="text-lg font-semibold text-foreground mb-4">
              Here's the truth nobody told you in medical school:
            </p>
            <p className="text-muted-foreground mb-4">
              In today's healthcare market, <strong className="text-foreground">clinical quality is assumed</strong>. Patient experience is the only differentiator that matters.
            </p>
            <p className="text-muted-foreground">
              Your patients can't judge whether you made the right clinical diagnosis. But they absolutely judge whether your front desk answered pleasantly, how long they waited, if you made eye contact, whether they felt heard, and if your staff remembered their name.
            </p>
            <p className="text-lg font-bold text-primary mt-4">
              This isn't superficial. This IS healthcare.
            </p>
          </div>
        </div>
      </section>

      {/* Transformation Metrics */}
      <section className="py-20 bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
            Real Practices. Real Transformation. <span className="text-primary">Real Numbers.</span>
          </h2>
          <p className="text-lg text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
            Our framework has been battle-tested with medical practices across multiple states to achieve:
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Before PXC */}
            <Card className="border-destructive/50">
              <CardHeader>
                <CardTitle className="text-2xl text-destructive">Before PXC</CardTitle>
                <CardDescription>The Chaos You're Living</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: "Staff turnover", value: "40-60% annually" },
                  { label: "Patient wait times", value: "30-45 minutes" },
                  { label: "No-show rate", value: "12-15%" },
                  { label: "Online rating", value: "3.2 stars" },
                  { label: "New patient growth", value: "Flat or declining" },
                  { label: "Owner stress level", value: "Maximum" },
                ].map((metric, i) => (
                  <div key={i} className="flex justify-between py-2 border-b border-border last:border-0">
                    <span className="text-muted-foreground">{metric.label}:</span>
                    <span className="font-semibold text-destructive">{metric.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* After PXC */}
            <Card className="border-primary/50 bg-primary/5">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">After PXC</CardTitle>
                <CardDescription>The Clarity You Deserve</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { label: "Staff turnover", value: "10-20% annually" },
                  { label: "Patient wait times", value: "10-15 minutes" },
                  { label: "No-show rate", value: "2-4%" },
                  { label: "Online rating", value: "4.7+ stars" },
                  { label: "New patient growth", value: "25-60% increase" },
                  { label: "Owner stress level", value: "Manageable & sustainable" },
                ].map((metric, i) => (
                  <div key={i} className="flex justify-between py-2 border-b border-border last:border-0">
                    <span className="text-muted-foreground">{metric.label}:</span>
                    <span className="font-semibold text-primary">{metric.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: TrendingUp, label: "25-60% increase", desc: "in patient referrals within 12 months" },
              { icon: Clock, label: "No-shows drop", desc: "from 12-15% to under 3%" },
              { icon: Users, label: "40-70% reduction", desc: "in staff turnover" },
              { icon: Star, label: "4.7+ star rating", desc: "with 200+ reviews" },
            ].map((item, i) => (
              <Card key={i} className="text-center hover-elevate">
                <CardContent className="pt-6">
                  <item.icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <div className="text-xl font-bold text-foreground mb-2">{item.label}</div>
                  <div className="text-sm text-muted-foreground">{item.desc}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* The Unified PX System Overview */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              What Actually Works: <span className="text-primary">The Unified PX System™</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              At Patient eXperience Consulting, we've cracked the code on practice transformation. Our approach is different because we know this truth: <strong className="text-foreground">You cannot fix patient experience without first fixing what's happening inside your practice.</strong>
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: "The Puzzle Pyramid™",
                subtitle: "Deployment Model",
                icon: "🧩",
                items: [
                  { label: "ENGAGE", desc: "Build Trust & Activate" },
                  { label: "EDUCATE", desc: "Grow Knowledge & Skills" },
                  { label: "EXCEL", desc: "Optimize & Elevate" },
                ],
              },
              {
                title: "The IMPACT Framework™",
                subtitle: "Strategic Blueprint",
                icon: "⚙️",
                items: [
                  { label: "I", desc: "Intelligent Assessment & Integration" },
                  { label: "M", desc: "Mindful Leadership Development" },
                  { label: "P", desc: "Patient-Centric Experience Optimization" },
                  { label: "A", desc: "Automated Workflow Excellence" },
                  { label: "C", desc: "Cultural Transformation & Engagement" },
                  { label: "T", desc: "Transformational Results & Sustainability" },
                ],
              },
              {
                title: "The AI-Fueled PX Cycle™",
                subtitle: "Sustainability Loop",
                icon: "🔁",
                items: [
                  { label: "ENGAGE", desc: "Connect Deeply" },
                  { label: "EDUCATE", desc: "Grow Together" },
                  { label: "EXCEL", desc: "Run Smarter" },
                  { label: "IMPACT", desc: "Lead Change" },
                ],
              },
            ].map((framework, i) => (
              <Card key={i} className="hover-elevate">
                <CardHeader>
                  <div className="text-4xl mb-2">{framework.icon}</div>
                  <CardTitle>{framework.title}</CardTitle>
                  <CardDescription>{framework.subtitle}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {framework.items.map((item, j) => (
                      <li key={j} className="flex items-start space-x-2">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                          {item.label.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-sm">{item.label}</div>
                          <div className="text-xs text-muted-foreground">{item.desc}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" asChild data-testid="button-learn-more-system">
              <Link href="/services">
                <a>
                  Learn More About Our System
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10" id="book-session">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Your Next Step: <span className="text-primary">The Puzzle Pyramid Strategy Session</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Stop struggling alone. Stop implementing tactics without a system. Stop feeling trapped in the practice you built.
          </p>
          
          <Card className="text-left mb-8">
            <CardContent className="pt-6">
              <p className="font-semibold mb-4">In 45 minutes, we'll show you:</p>
              <ul className="space-y-3 mb-6">
                {[
                  "Where your practice is leaking time, money, and energy",
                  "The #1 bottleneck holding back your growth",
                  "Quick wins you can implement this week",
                  "Whether The Unified PX System™ is right for your practice",
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t">
                <div className="space-y-2">
                  <p className="font-semibold">This session is:</p>
                  <ul className="space-y-1 text-sm">
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Completely free</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Zero obligation</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Tailored to your specific practice</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-primary" />
                      <span>Led by experienced PXC consultants</span>
                    </li>
                  </ul>
                </div>
                <div className="flex items-center justify-center">
                  <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4 text-center">
                    <Award className="h-8 w-8 mx-auto mb-2 text-destructive" />
                    <p className="text-sm font-semibold">Limited Spots Available</p>
                    <p className="text-xs text-muted-foreground">Serious practice owners/leaders only</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button
            size="lg"
            className="text-lg px-10 py-7 h-auto"
            asChild
            data-testid="button-book-final-cta"
          >
            <Link href="/contact">
              <a>
                Book Your Free Puzzle Pyramid Strategy Session Now
                <ArrowRight className="ml-2 h-6 w-6" />
              </a>
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

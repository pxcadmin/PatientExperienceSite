import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Users2, LineChart, Cog, HeartHandshake, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Services() {
  const impactFramework = [
    {
      letter: "I",
      title: "Intelligent Assessment & Integration",
      icon: Brain,
      description: "Comprehensive organizational health evaluation using AI-powered analytics, technology stack assessment, workflow mapping with AI enhancement opportunities, and staff engagement baseline measurement.",
    },
    {
      letter: "M",
      title: "Mindful Leadership Development",
      icon: Users2,
      description: "Values-based leadership training, executive coaching focused on emotional intelligence and change management, AI-enhanced performance management, and leadership accountability frameworks.",
    },
    {
      letter: "P",
      title: "Patient-Centric Experience Optimization",
      icon: HeartHandshake,
      description: "Implementation of a 10-point patient experience framework, AI-driven patient feedback analysis, workflow automation to reduce wait times, and personalized patient engagement strategies.",
    },
    {
      letter: "A",
      title: "Automated Workflow Excellence",
      icon: Cog,
      description: "Strategic AI implementation across clinical and administrative processes, custom GPT development for practice-specific needs, intelligent scheduling, and predictive analytics for operational efficiency.",
    },
    {
      letter: "C",
      title: "Cultural Transformation & Engagement",
      icon: Users2,
      description: "Holistic workplace culture assessment and redesign, employee engagement programs with AI-enhanced feedback loops, professional development pathways, and communication infrastructure optimization.",
    },
    {
      letter: "T",
      title: "Transformational Results & Sustainability",
      icon: TrendingUp,
      description: "Continuous monitoring and optimization, ROI measurement and value-based outcome tracking, long-term sustainability planning, and an innovation pipeline for emerging technologies.",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-background via-background to-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            The <span className="text-primary">Unified PX System™</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            A proprietary three-framework methodology that transforms practices from the inside out through a synergistic combination of AI-driven efficiency and human-centric leadership.
          </p>
          <Button size="lg" asChild data-testid="button-contact-services">
            <Link href="/contact">
              <a>
                Start Your Transformation
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Link>
          </Button>
        </div>
      </section>

      {/* The Puzzle Pyramid */}
      <section className="py-20 bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-5xl mb-4">🧩</div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              The <span className="text-primary">Puzzle Pyramid™</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our proprietary deployment methodology that ensures each piece fits perfectly into your practice's unique structure
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                phase: "ENGAGE",
                title: "Build Trust & Activate",
                description: "Foster collaboration, open communication, and recognition. Patients feel heard. Staff feel valued. Momentum begins.",
                features: [
                  "Comprehensive assessment of current state",
                  "Stakeholder alignment",
                  "Vision casting",
                  "Team mobilization",
                ],
              },
              {
                phase: "EDUCATE",
                title: "Grow Knowledge & Skills",
                description: "Leadership development, staff training, patient education. Everyone learns, adapts, and moves forward together.",
                features: [
                  "Knowledge transfer",
                  "Skill development",
                  "Cultural indoctrination",
                  "System mastery",
                ],
              },
              {
                phase: "EXCEL",
                title: "Optimize & Elevate",
                description: "AI-driven workflows, efficiency, and satisfaction. Your practice runs smoothly, exceeding expectations while growing profits.",
                features: [
                  "Performance optimization",
                  "Results measurement",
                  "Continuous improvement",
                  "Sustainability assurance",
                ],
              },
            ].map((phase, i) => (
              <Card key={i} className="hover-elevate">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold text-xl">{i + 1}</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-primary">{phase.phase}</div>
                      <CardTitle className="text-lg">{phase.title}</CardTitle>
                    </div>
                  </div>
                  <CardDescription>{phase.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {phase.features.map((feature, j) => (
                      <li key={j} className="flex items-start space-x-2 text-sm">
                        <span className="text-primary mt-1">•</span>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* The IMPACT Framework */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-5xl mb-4">⚙️</div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              The <span className="text-primary">IMPACT Framework™</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Six pillars of lasting transformation that address every aspect of your practice
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {impactFramework.map((pillar, i) => (
              <Card key={i} className="hover-elevate">
                <CardHeader>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-bold text-2xl">{pillar.letter}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <pillar.icon className="h-6 w-6 text-primary mb-2" />
                      <CardTitle className="text-lg leading-tight">{pillar.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{pillar.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* The AI-Fueled PX Cycle */}
      <section className="py-20 bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="text-5xl mb-4">🔁</div>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              The <span className="text-primary">AI-Fueled People Powered PX Cycle™</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              The continuous improvement cycle that keeps progress alive and compounds over time
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  {[
                    { label: "ENGAGE", desc: "Connect Deeply - Build trust and participation through communication and recognition" },
                    { label: "EDUCATE", desc: "Grow Together - Train staff, empower leaders, educate patients" },
                    { label: "EXCEL", desc: "Run Smarter - Use AI-streamlined workflows to reduce friction and boost satisfaction" },
                    { label: "IMPACT", desc: "Lead Change - Expand influence, track ROI, and scale what works" },
                  ].map((step, i) => (
                    <div key={i} className="flex items-start space-x-4 pb-6 last:pb-0 border-b last:border-0">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                        <span className="text-accent font-bold">{i + 1}</span>
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-foreground mb-1">{step.label}</div>
                        <p className="text-sm text-muted-foreground">{step.desc}</p>
                      </div>
                      {i < 3 && (
                        <div className="flex-shrink-0 text-2xl text-muted-foreground">→</div>
                      )}
                    </div>
                  ))}
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 text-center mt-8">
                    <div className="text-xl font-bold text-primary mb-2">
                      The Patient-Staff Powerhouse™
                    </div>
                    <p className="text-sm text-muted-foreground">
                      At the center of it all: thriving culture, loyal patients, and scalable operations. The cycle ensures improvements don't fade—they compound.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Implementation Journey */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Your <span className="text-primary">Restoration Journey</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              A proven, step-by-step process from chaos to clarity
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { step: "1", title: "Strategy Session", desc: "45-minute free consultation to identify bottlenecks and quick wins" },
              { step: "2", title: "Practice Diagnosis", desc: "Comprehensive assessment of patient journey, staff engagement, and workflows" },
              { step: "3", title: "Treatment Plan", desc: "Custom roadmap with prioritized actions and ROI projections" },
              { step: "4", title: "System Implementation", desc: "Deploy Unified PX System with ongoing assessment and adjustment" },
              { step: "5", title: "Practice Playground™", desc: "Ongoing support, training, and community for sustainable excellence" },
            ].map((item, i) => (
              <Card key={i} className="hover-elevate text-center">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold text-primary">{item.step}</span>
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas CTA */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Serving <span className="text-primary">Central & Southern Florida</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            We proudly serve medical practices across all counties in Central and Southern Florida with location-specific expertise and support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild data-testid="button-view-locations">
              <a href="#locations">
                View Service Areas
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild data-testid="button-book-session-services">
              <Link href="/contact">
                <a>Book Your Free Strategy Session</a>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Experience the <span className="text-primary">PXC Difference</span>?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join the growing community of medical practices that have discovered sustainable growth, enhanced reputation, and profound fulfillment.
          </p>
          <Button size="lg" className="text-lg px-10 py-7 h-auto" asChild data-testid="button-get-started">
            <Link href="/contact">
              <a>
                Get Started Today
                <ArrowRight className="ml-2 h-6 w-6" />
              </a>
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

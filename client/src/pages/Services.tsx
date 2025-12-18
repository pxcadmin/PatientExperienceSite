import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Users2, LineChart, Cog, HeartHandshake, TrendingUp } from "lucide-react";
import { Link } from "wouter";

import unifiedPxcSystem from "@assets/unified_px_system_1765984964786.png";
import impactImage from "@assets/impactLONG_-_Copy_1765984964782.png";
import threeStaffLaughing from "@assets/THREE_MED_STAFF_LAUGHNING_1765985348106.jpg";
import adminAndMa from "@assets/ADMIN_AND_MA_1765985324649.jpg";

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
      {/* Hero Section - BLACK background */}
      <section className="relative py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-white">
            The <span className="text-[#B2EBF9]">Unified PXC System</span>
          </h1>
          <p className="text-xl text-[#AEA1EA] mb-8 max-w-3xl mx-auto">
            We guide overwhelmed practice owners from burnout and breakdown to people-first, high-performing practices where staff stay, patients return, and the business runs without you—restoring revenue, retention, and your sense of purpose.
          </p>
          <Button 
            size="lg" 
            className="bg-[#FB0000] hover:bg-[#FB0000] text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
            asChild 
            data-testid="button-contact-services"
          >
            <Link href="/contact">
              Start Your Transformation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
      {/* Unified PXC System Visual - WHITE background */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              The <span className="text-[#FB0000]">Complete System</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Every touchpoint of the patient experience, optimized and integrated
            </p>
          </div>

          {/* Unified PXC System Image */}
          <div className="flex justify-center mb-12">
            <div className="relative max-w-4xl w-full">
              <img 
                src={unifiedPxcSystem} 
                alt="Unified PXC System - Patient Experience Touchpoints" 
                className="w-full rounded-xl shadow-2xl"
              />
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-black text-white px-6 py-3 rounded-full shadow-lg">
                <span className="text-[#B2EBF9] font-bold">People First. AI Empowered.</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* The Puzzle Pyramid - WHITE background with bg image */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src={threeStaffLaughing} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              The <span className="text-[#FB0000]">Puzzle Pyramid</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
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
              <Card key={i} className="hover-elevate border-gray-200 bg-white">
                <CardHeader>
                  <div className="flex items-center space-x-3 mb-2">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#FB0000]/10 flex items-center justify-center">
                      <span className="text-[#FB0000] font-bold text-xl">{i + 1}</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#FB0000]">{phase.phase}</div>
                      <CardTitle className="text-lg text-black">{phase.title}</CardTitle>
                    </div>
                  </div>
                  <CardDescription className="text-gray-600">{phase.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {phase.features.map((feature, j) => (
                      <li key={j} className="flex items-start space-x-2 text-sm">
                        <span className="text-[#FB0000] mt-1">•</span>
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* The IMPACT Framework - BLACK background with image */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={adminAndMa} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
              The <span className="text-[#B2EBF9]">IMPACT Framework</span>
            </h2>
            <p className="text-lg text-[#AEA1EA] max-w-3xl mx-auto">
              Six pillars of lasting transformation that address every aspect of your practice
            </p>
          </div>

          {/* IMPACT Framework Image */}
          <div className="flex justify-center mb-12">
            <div className="max-w-3xl w-full bg-black rounded-xl overflow-hidden shadow-2xl border border-white/10">
              <img 
                src={impactImage} 
                alt="IMPACT Framework - AI Enhanced Healthcare Excellence" 
                className="w-full"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {impactFramework.map((pillar, i) => (
              <Card key={i} className="hover-elevate bg-white/5 border-white/10">
                <CardHeader>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-[#FB0000]/20 flex items-center justify-center">
                      <span className="text-[#FB0000] font-bold text-2xl">{pillar.letter}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <pillar.icon className="h-6 w-6 text-[#B2EBF9] mb-2" />
                      <CardTitle className="text-lg leading-tight text-white">{pillar.title}</CardTitle>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-[#AEA1EA]">{pillar.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* The AI-Fueled PX Cycle - WHITE background */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              The <span className="text-[#FB0000]">AI-Fueled People Powered PX Cycle</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The continuous improvement cycle that keeps progress alive and compounds over time
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="border-gray-200">
              <CardContent className="pt-6">
                <div className="space-y-6">
                  {[
                    { label: "ENGAGE", desc: "Connect Deeply - Build trust and participation through communication and recognition" },
                    { label: "EDUCATE", desc: "Grow Together - Train staff, empower leaders, educate patients" },
                    { label: "EXCEL", desc: "Run Smarter - Use AI-streamlined workflows to reduce friction and boost satisfaction" },
                    { label: "IMPACT", desc: "Lead Change - Expand influence, track ROI, and scale what works" },
                  ].map((step, i) => (
                    <div key={i} className="flex items-start space-x-4 pb-6 last:pb-0 border-b border-gray-200 last:border-0">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#B2EBF9]/20 flex items-center justify-center">
                        <span className="text-[#0075C4] font-bold">{i + 1}</span>
                      </div>
                      <div className="flex-1">
                        <div className="mb-1 text-[#c78cff] font-semibold">{step.label}</div>
                        <p className="text-sm text-[#80e8ff]">{step.desc}</p>
                      </div>
                      {i < 3 && (
                        <div className="flex-shrink-0 text-2xl text-gray-400">→</div>
                      )}
                    </div>
                  ))}
                  <div className="border border-[#FB0000]/20 rounded-lg p-6 text-center mt-8 bg-[#fb000030]">
                    <div className="text-xl font-bold text-[#FB0000] mb-2">
                      The Patient-Staff Powerhouse
                    </div>
                    <p className="text-sm text-[#69dfff]">
                      At the center of it all: thriving culture, loyal patients, and scalable operations. The cycle ensures improvements don't fade—they compound.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Implementation Journey - BLACK background */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
              Your <span className="text-[#B2EBF9]">Restoration Journey</span>
            </h2>
            <p className="text-lg text-[#AEA1EA] max-w-3xl mx-auto">
              A proven, step-by-step process from chaos to clarity
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { step: "1", title: "Strategy Session", desc: "45-minute free consultation to identify bottlenecks and quick wins" },
              { step: "2", title: "Practice Diagnosis", desc: "Comprehensive assessment of patient journey, staff engagement, and workflows" },
              { step: "3", title: "Treatment Plan", desc: "Custom roadmap with prioritized actions and ROI projections" },
              { step: "4", title: "System Implementation", desc: "Deploy Unified PX System with ongoing assessment and adjustment" },
              { step: "5", title: "Practice Playground", desc: "Ongoing support, training, and community for sustainable excellence" },
            ].map((item, i) => (
              <Card key={i} className="hover-elevate text-center bg-white/5 border-white/10">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-[#FB0000]/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl font-bold text-[#FB0000]">{item.step}</span>
                  </div>
                  <CardTitle className="text-lg text-white">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-[#AEA1EA]">{item.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* Service Areas CTA - WHITE background */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-black">
            Serving <span className="text-[#FB0000]">Central & Southern Florida</span>
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            We proudly serve medical practices across all counties in Central and Southern Florida with location-specific expertise and support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-[#FB0000] hover:bg-[#FB0000] text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
              asChild 
              data-testid="button-view-locations"
            >
              <a href="#locations">
                View Service Areas
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-[#FB0000] text-[#FB0000] hover:bg-[#FB0000]/10"
              asChild 
              data-testid="button-book-session-services"
            >
              <Link href="/contact">
                Book Your Free Strategy Session
              </Link>
            </Button>
          </div>
        </div>
      </section>
      {/* Final CTA - BLACK background */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
            Ready to Go From <span className="text-[#FB0000]">Burnout</span> to <span className="text-[#B2EBF9]">Breakthrough</span>?
          </h2>
          <p className="text-lg text-[#AEA1EA] mb-8 max-w-2xl mx-auto">
            Stop fighting fires. Start leading again. Join the growing community of medical practices that have discovered the power of people-first, AI-empowered transformation.
          </p>
          <Button 
            size="lg" 
            className="text-lg px-10 py-7 h-auto bg-[#FB0000] hover:bg-[#FB0000] text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]" 
            asChild 
            data-testid="button-get-started"
          >
            <Link href="/contact">
              Get Started Today
              <ArrowRight className="ml-2 h-6 w-6" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

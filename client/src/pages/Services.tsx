import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Brain, Users2, LineChart, Cog, HeartHandshake, TrendingUp, ChevronDown, MapPin } from "lucide-react";
import { Link } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import unifiedPxcSystem from "@assets/unified_px_system_1765984964786.png";
import impactImage from "@assets/impactLONG_-_Copy_1765984964782.png";
import threeStaffLaughing from "@assets/THREE_MED_STAFF_LAUGHNING_1765985348106.jpg";
import adminAndMa from "@assets/ADMIN_AND_MA_1765985324649.jpg";

const FLORIDA_COUNTIES = [
  { name: "Orange County", slug: "orange", region: "Central Florida" },
  { name: "Seminole County", slug: "seminole", region: "Central Florida" },
  { name: "Lake County", slug: "lake", region: "Central Florida" },
  { name: "Polk County", slug: "polk", region: "Central Florida" },
  { name: "Volusia County", slug: "volusia", region: "Central Florida" },
  { name: "Osceola County", slug: "osceola", region: "Central Florida" },
  { name: "Miami-Dade County", slug: "miami-dade", region: "Southern Florida" },
  { name: "Broward County", slug: "broward", region: "Southern Florida" },
  { name: "Palm Beach County", slug: "palm-beach", region: "Southern Florida" },
  { name: "Lee County", slug: "lee", region: "Southern Florida" },
  { name: "Collier County", slug: "collier", region: "Southern Florida" },
  { name: "Hillsborough County", slug: "hillsborough", region: "Southern Florida" },
  { name: "Pinellas County", slug: "pinellas", region: "Southern Florida" },
  { name: "Sarasota County", slug: "sarasota", region: "Southern Florida" },
  { name: "Manatee County", slug: "manatee", region: "Southern Florida" },
  { name: "Charlotte County", slug: "charlotte", region: "Southern Florida" },
];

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
              Your <span className="text-[#47d8ff]">Restoration Journey</span>
            </h2>
            <p className="text-lg text-[#AEA1EA] max-w-3xl mx-auto">
              A proven, step-by-step process from chaos to clarity
            </p>
          </div>

          <div className="space-y-6">
            {[
              { 
                step: "1", 
                title: "Puzzle Pyramid Strategy Session", 
                desc: "60-minute complimentary consultation to identify the top bottlenecks and pain points, suggested next steps, and custom roadmap with quick wins" 
              },
              { 
                step: "2", 
                title: "Practice Diagnosis", 
                desc: "Comprehensive multi-day assessment of patient touchpoints, workflows, and operations through interviews, observations, team meetings, and surveys of both staff and patients" 
              },
              { 
                step: "3", 
                title: "Prescribed Treatment Plan", 
                desc: "Custom plan of care composed of strategic operations, leadership development and training, and AI integration including milestones, prioritized actions, and ROI projections" 
              },
              { 
                step: "4", 
                title: "Unified PXC System Implementation", 
                desc: "Deploy proprietary frameworks Puzzle Pyramid: Engage, Educate, Excel; IMPACT, and AI-Fueled, People Powered PX Cycle as well as integrating custom AI tools and systems using a hybrid model for ongoing assessment and adjustment virtually and on-site" 
              },
              { 
                step: "5", 
                title: "Practice Professionals Playground", 
                desc: "Ongoing support, training, deliverables, coaching calls along with online office hours and community for sustainable excellence during the treatment plan as well as available for continued access rather than retainers" 
              },
            ].map((item, i) => (
              <Card key={i} className="hover-elevate bg-white/5 border-white/10">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center bg-[#47d8ff]/20">
                      <span className="text-3xl font-bold text-[#FB0000]">{item.step}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-[#47d8ff] mb-2">{item.title}</h3>
                      <p className="text-[#AEA1EA]">{item.desc}</p>
                    </div>
                  </div>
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
            Serving <span className="text-[#FB0000]">Practices Nationally</span>
          </h2>
          <p className="text-lg text-gray-600 mb-4 max-w-2xl mx-auto">
            We treat practices in all states with localized expertise for the state of Florida.
          </p>
          <div className="flex items-center justify-center gap-2 mb-8 text-gray-700">
            <MapPin className="h-5 w-5 text-[#FB0000]" />
            <span className="font-medium">Headquartered in Manatee County, Florida</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  size="lg" 
                  className="bg-[#FB0000] hover:bg-[#FB0000] text-black font-bold transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
                  data-testid="button-view-locations"
                >
                  View Service Areas
                  <ChevronDown className="ml-2 h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="center" className="w-56 max-h-96 overflow-y-auto bg-white border-gray-200">
                <div className="px-2 py-1.5">
                  <div className="text-xs font-semibold text-[#AEA1EA] mb-1">
                    Central Florida
                  </div>
                </div>
                {FLORIDA_COUNTIES.filter(c => c.region === "Central Florida").map((county) => (
                  <DropdownMenuItem key={county.slug} asChild className="text-gray-700 hover:text-[#FB0000] hover:bg-gray-50 focus:bg-gray-50 focus:text-[#FB0000] cursor-pointer">
                    <Link href={`/services/${county.slug}`} data-testid={`link-service-county-${county.slug}`}>
                      {county.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
                <div className="px-2 py-1.5 mt-2">
                  <div className="text-xs font-semibold text-[#AEA1EA] mb-1">
                    Southern Florida
                  </div>
                </div>
                {FLORIDA_COUNTIES.filter(c => c.region === "Southern Florida").map((county) => (
                  <DropdownMenuItem key={county.slug} asChild className="text-gray-700 hover:text-[#FB0000] hover:bg-gray-50 focus:bg-gray-50 focus:text-[#FB0000] cursor-pointer">
                    <Link href={`/services/${county.slug}`} data-testid={`link-service-county-${county.slug}`}>
                      {county.name}
                    </Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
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

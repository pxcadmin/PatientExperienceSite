import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Users, TrendingUp, Award, Clock, Star, Zap, BookOpen, Shield, Heart, Target, Sparkles } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section - BLACK background with cyan/violet text accents */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="text-lg text-[#AEA1EA] font-medium uppercase tracking-wider">
              People First. AI Empowered. Results That Sustain.
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
              From <span className="text-[#FB0000]">Burnout</span> to <span className="text-[#B2EBF9]">Breakthrough</span>
            </h1>
            <p className="text-xl sm:text-2xl text-[#AEA1EA] max-w-4xl mx-auto leading-relaxed">
              We guide overwhelmed medical practice owners from chaos and exhaustion to people-first, high-performing practices where <span className="text-white font-semibold">staff stay, patients return, and the business runs without you</span>—restoring revenue, retention, and your sense of purpose.
            </p>
            <p className="text-lg text-white font-medium">
              Stop fighting fires. Start leading again.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button
                size="lg"
                className="text-lg px-8 py-6 h-auto bg-[#FB0000] hover:bg-[#FB0000] text-white border-none transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
                asChild
                data-testid="button-book-session-hero"
              >
                <a href="#book-session">
                  Book Your Free Strategy Session
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-6 h-auto border-[#B2EBF9] text-[#B2EBF9] hover:bg-[#B2EBF9]/10 hover:text-[#B2EBF9]"
                asChild
                data-testid="button-free-audit"
              >
                <Link href="/contact">
                  Get Your Free IMPACT Audit
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Problem Section - WHITE background */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-6 text-black">
            Is Your Practice in <span className="text-[#FB0000]">Survival Mode</span>?
          </h2>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            You entered medicine to heal patients—not to manage staff drama, drown in administrative chaos, or feel trapped in the practice you built.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              "Decreased staff retention and difficulty hiring loyal, committed team members",
              "Poor engagement from both staff and patients—disconnection and low morale",
              "Burnout and overwhelm, working late nights managing charting and admin",
              "Eroding patient experience with satisfaction scores staying flat despite effort",
              "Worsening reputation and growing fear of long-term sustainability",
              "Exhaustion from role overload—constantly filling gaps, unable to delegate",
              "No time for strategic improvements, stuck in survival mode",
              "Neglected personal life—family time sacrificed, passion for medicine fading",
            ].map((item, i) => (
              <div key={i} className="flex items-start space-x-3 p-4 rounded-md bg-gray-50 border border-gray-200">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FB0000]/10 flex items-center justify-center">
                  <span className="text-[#FB0000] text-sm font-bold">!</span>
                </div>
                <p className="text-gray-700 text-sm">{item}</p>
              </div>
            ))}
          </div>

          <div className="bg-black rounded-lg p-8 text-center">
            <p className="text-lg text-[#AEA1EA] mb-4">
              Here's the truth nobody told you in medical school:
            </p>
            <p className="text-xl font-bold text-white mb-4">
              You've lost the cultural and operational foundation that fuels excellence—leaving your team drained, your reputation fragile, and your mission slipping away.
            </p>
            <p className="text-[#B2EBF9] font-semibold">
              But it doesn't have to stay this way.
            </p>
          </div>
        </div>
      </section>

      {/* Core Transformation - BLACK background */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
              The <span className="text-[#B2EBF9]">Transformation</span> You Deserve
            </h2>
            <p className="text-lg text-[#AEA1EA] max-w-3xl mx-auto">
              What changes when you implement the Unified PXC System:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Operational Efficiency */}
            <Card className="bg-white/5 border-white/10 hover-elevate">
              <CardHeader>
                <Zap className="h-10 w-10 text-[#FB0000] mb-2" />
                <CardTitle className="text-[#B2EBF9]">Operational Efficiency</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Charting and admin no longer spill into after-hours",
                  "AI systems handle repetitive tasks, freeing team capacity",
                  "Workflows run smoothly without staff exhaustion",
                  "Providers leave on time—every day",
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-[#FB0000] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-white">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Cultural Transformation */}
            <Card className="bg-white/5 border-white/10 hover-elevate">
              <CardHeader>
                <Heart className="h-10 w-10 text-[#FB0000] mb-2" />
                <CardTitle className="text-[#B2EBF9]">Cultural Transformation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Team-driven, energized workplace culture emerges",
                  "Staff placed in roles aligned with their strengths",
                  "Communication errors eliminated—higher accuracy",
                  "Leadership training produces measurable KPI improvements",
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-[#FB0000] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-white">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Provider + Patient Experience */}
            <Card className="bg-white/5 border-white/10 hover-elevate">
              <CardHeader>
                <Star className="h-10 w-10 text-[#FB0000] mb-2" />
                <CardTitle className="text-[#B2EBF9]">Experience Excellence</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Providers feel rested, present, and passionate again",
                  "Deeper patient trust through attentive care",
                  "Patients refer others—online ratings increase",
                  "Your practice becomes known for excellent care",
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-[#FB0000] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-white">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Key Metrics */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: TrendingUp, value: "25-60%", label: "Increase in Patient Referrals" },
              { icon: Clock, value: "<3%", label: "No-Show Rate (Down from 15%)" },
              { icon: Users, value: "40-70%", label: "Reduction in Staff Turnover" },
              { icon: Star, value: "4.7+", label: "Star Rating with 200+ Reviews" },
            ].map((item, i) => (
              <Card key={i} className="text-center bg-white/5 border-white/10">
                <CardContent className="pt-6">
                  <item.icon className="h-10 w-10 mx-auto mb-3 text-[#FB0000]" />
                  <div className="text-3xl font-bold text-[#B2EBF9] mb-1">{item.value}</div>
                  <div className="text-sm text-[#AEA1EA]">{item.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* The Unified PXC System - WHITE background */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              The <span className="text-[#FB0000]">Unified PXC System</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our proprietary methodology that rebuilds team culture and leadership from the inside out—using systems, training, and AI automation that create people-first performance.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* The IMPACT Framework */}
            <Card className="border-gray-200 hover-elevate">
              <CardHeader className="text-center">
                <Target className="h-12 w-12 mx-auto mb-2 text-[#FB0000]" />
                <CardTitle className="text-black">The IMPACT Framework</CardTitle>
                <CardDescription>AI-Enhanced Healthcare Excellence</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {[
                    { letter: "I", text: "Intelligent Assessment & Integration" },
                    { letter: "M", text: "Mindful Leadership Development" },
                    { letter: "P", text: "Patient-Centric Experience Optimization" },
                    { letter: "A", text: "Automated Workflow Excellence" },
                    { letter: "C", text: "Cultural Transformation & Engagement" },
                    { letter: "T", text: "Transformational Results & Sustainability" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <span className="w-7 h-7 rounded-full bg-[#FB0000] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                        {item.letter}
                      </span>
                      <span className="text-sm text-gray-700">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* The Puzzle Pyramid */}
            <Card className="border-gray-200 hover-elevate">
              <CardHeader className="text-center">
                <Sparkles className="h-12 w-12 mx-auto mb-2 text-[#FB0000]" />
                <CardTitle className="text-black">The Puzzle Pyramid</CardTitle>
                <CardDescription>Engage. Educate. Excel.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {[
                    { phase: "ENGAGE", desc: "Build Trust & Activate", details: "Assessment, stakeholder alignment, vision casting, team mobilization" },
                    { phase: "EDUCATE", desc: "Grow Knowledge & Skills", details: "Knowledge transfer, skill development, cultural indoctrination, system mastery" },
                    { phase: "EXCEL", desc: "Optimize & Elevate", details: "Performance optimization, results measurement, continuous improvement" },
                  ].map((item, i) => (
                    <li key={i} className="p-3 bg-gray-50 rounded-lg">
                      <div className="font-bold text-[#FB0000] text-sm">{item.phase}</div>
                      <div className="font-semibold text-black text-sm">{item.desc}</div>
                      <div className="text-xs text-gray-600 mt-1">{item.details}</div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* From Patients to Profits */}
            <Card className="border-gray-200 hover-elevate">
              <CardHeader className="text-center">
                <BookOpen className="h-12 w-12 mx-auto mb-2 text-[#FB0000]" />
                <CardTitle className="text-black">From Patients to Profits</CardTitle>
                <CardDescription>16-Week Transformation Roadmap</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    { icon: Users, text: "Loyal staff who stay and grow with you" },
                    { icon: Heart, text: "Raving patients who refer others" },
                    { icon: TrendingUp, text: "Increased profits without more hours" },
                    { icon: Clock, text: "Work-life balance that's actually real" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg">
                      <item.icon className="h-5 w-5 text-[#FB0000] flex-shrink-0" />
                      <span className="text-sm text-gray-700">{item.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 p-3 bg-[#FB0000]/5 rounded-lg border border-[#FB0000]/20">
                  <p className="text-xs text-center text-gray-600">
                    The complete system that takes you from chaos to clarity in 16 weeks
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button 
              size="lg" 
              className="bg-[#FB0000] hover:bg-[#FB0000] text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
              asChild 
              data-testid="button-learn-more-system"
            >
              <Link href="/services">
                Explore Our Full Service Suite
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Your Path Forward - 7 Category Offers - BLACK background */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
              Your <span className="text-[#B2EBF9]">Path Forward</span>
            </h2>
            <p className="text-lg text-[#AEA1EA] max-w-3xl mx-auto">
              Whether you need a quick win or a complete transformation, we have a solution designed for where you are right now.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "The IMPACT Audit Starter Kit",
                price: "FREE",
                type: "Lead Magnet",
                desc: "Start with the 5 Non-Negotiable AI Rules for staff to prevent compliance issues. Your first step toward transformation.",
                cta: "Get Your Free Audit",
                featured: false,
              },
              {
                title: "The Puzzle Piece Operational Fix",
                price: "$47",
                type: "Quick Win",
                desc: "Under-48-hour digital toolkit delivering immediate relief from a key operational bottleneck like phone management.",
                cta: "Fix Your First Puzzle Piece",
                featured: false,
              },
              {
                title: "The IMPACT Culture Accelerator",
                price: "$4,997",
                type: "Core Program",
                desc: "8-week deep dive into rebuilding team culture, integrating AI workflows, and making your practice self-sustaining.",
                cta: "Accelerate Your Culture",
                featured: true,
              },
              {
                title: "The IMPACT Leadership Pivot Intensive",
                price: "$2,500",
                type: "Hybrid Coaching",
                desc: "Curriculum plus two private 1:1 coaching sessions to overcome staff resistance and equip leaders to drive change.",
                cta: "Pivot Your Leadership",
                featured: false,
              },
              {
                title: "Full-Scope Puzzle Pyramid Implementation",
                price: "$10K+/mo",
                type: "Premium Done-For-You",
                desc: "Complete execution of the full PXC System—from operational foundation to leadership culture apex.",
                cta: "Get Full Implementation",
                featured: false,
              },
              {
                title: "Practice Professionals Playground",
                price: "Monthly",
                type: "Community & Support",
                desc: "Join a network of like-minded healthcare professionals with ongoing training, resources, and peer support.",
                cta: "Join the Playground",
                featured: false,
              },
            ].map((offer, i) => (
              <Card 
                key={i} 
                className={`hover-elevate ${offer.featured ? 'bg-[#FB0000]/10 border-[#FB0000]/50 ring-2 ring-[#FB0000]/30' : 'bg-white/5 border-white/10'}`}
                data-testid={`card-offer-${i}`}
              >
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-xs font-semibold px-2 py-1 rounded ${offer.featured ? 'bg-[#FB0000] text-white' : 'bg-white/10 text-[#AEA1EA]'}`}>
                      {offer.type}
                    </span>
                    <span className="text-xl font-bold text-[#B2EBF9]">{offer.price}</span>
                  </div>
                  <CardTitle className="text-white text-lg">{offer.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-[#AEA1EA] mb-4">{offer.desc}</p>
                  <Button 
                    className={`w-full ${offer.featured ? 'bg-[#FB0000] hover:bg-[#FB0000] text-white' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                    asChild
                  >
                    <Link href="/contact">
                      {offer.cta}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Jennifer Radu - WHITE background */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-black">
                Meet <span className="text-[#FB0000]">Jennifer Radu</span>
              </h2>
              <p className="text-lg text-gray-700 mb-4">
                With over 20 years of frontline healthcare experience—from elementary school teacher to managing 8 urgent care clinics simultaneously—I've seen the chaos firsthand.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                I watched brilliant providers stuck in "survival mode," dealing with constant firefighting, staff burnout, and disorganized workflows that distract from patient care.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                I started Patient eXperience Consulting because I realized most practices were trying to solve deep, systemic issues with band-aid solutions. <span className="font-semibold text-black">I wanted to build the system I wished I had—one that addresses root causes so providers can finally reclaim control.</span>
              </p>
              <div className="flex flex-wrap gap-4">
                {[
                  "200+ Healthcare Professionals Trained",
                  "UCAOA Accreditation Expert",
                  "Amazon Author",
                  "AI Integration Pioneer",
                ].map((item, i) => (
                  <span key={i} className="px-3 py-1 bg-[#FB0000]/10 text-[#FB0000] text-sm font-medium rounded-full">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-black rounded-lg p-8">
              <blockquote className="text-lg italic text-[#AEA1EA] mb-4">
                "I am on a mission to reignite the passion that drew providers to medicine in the first place. With the right systems and the right heart, we can build a healthcare future that is as compassionate as it is cutting-edge."
              </blockquote>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-[#FB0000] flex items-center justify-center text-white font-bold text-lg">
                  JR
                </div>
                <div>
                  <div className="font-semibold text-white">Jennifer Radu</div>
                  <div className="text-sm text-[#B2EBF9]">CEO & Founder, Patient eXperience Consulting</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section - BLACK background */}
      <section className="py-20 bg-black border-t border-[#FB0000]/20" id="book-session">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
            Ready to Go From <span className="text-[#FB0000]">Burnout</span> to <span className="text-[#B2EBF9]">Breakthrough</span>?
          </h2>
          <p className="text-lg text-[#AEA1EA] mb-8 max-w-2xl mx-auto">
            Stop struggling alone. Stop implementing tactics without a system. It's time to build a practice that runs without you—so you can get back to why you started.
          </p>
          
          <Card className="text-left mb-8 bg-white/5 border-white/10">
            <CardContent className="pt-6">
              <p className="font-semibold mb-4 text-white">In your free Puzzle Pyramid Strategy Session, we'll show you:</p>
              <ul className="space-y-3 mb-6">
                {[
                  "Where your practice is leaking time, money, and energy",
                  "The #1 bottleneck holding back your growth and causing burnout",
                  "Quick wins you can implement this week for immediate relief",
                  "Which PXC solution is the right fit for your practice stage",
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-[#FB0000] flex-shrink-0 mt-0.5" />
                    <span className="text-white">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div className="space-y-2">
                  <p className="font-semibold text-white">This session is:</p>
                  <ul className="space-y-1 text-sm">
                    {[
                      "Completely free—no strings attached",
                      "Zero obligation or pressure",
                      "Tailored to your specific practice challenges",
                      "Led by experienced PXC consultants",
                    ].map((item, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-[#FB0000]" />
                        <span className="text-[#AEA1EA]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-center">
                  <div className="bg-[#FB0000]/10 border border-[#FB0000]/30 rounded-lg p-4 text-center">
                    <Shield className="h-8 w-8 mx-auto mb-2 text-[#FB0000]" />
                    <p className="text-sm font-semibold text-white">For Committed Practice Owners</p>
                    <p className="text-xs text-[#AEA1EA]">Ready to invest in real transformation</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button
            size="lg"
            className="text-lg px-10 py-7 h-auto bg-[#FB0000] hover:bg-[#FB0000] text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
            asChild
            data-testid="button-book-final-cta"
          >
            <Link href="/contact">
              Book Your Free Strategy Session Now
              <ArrowRight className="ml-2 h-6 w-6" />
            </Link>
          </Button>

          <p className="mt-6 text-sm text-[#AEA1EA]">
            Or start with the <Link href="/contact" className="text-[#B2EBF9] underline hover:text-white">Free IMPACT Audit Starter Kit</Link> to see immediate opportunities.
          </p>
        </div>
      </section>
    </div>
  );
}

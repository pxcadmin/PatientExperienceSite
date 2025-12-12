import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Users, TrendingUp, Award, Clock, Star } from "lucide-react";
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
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
              The Practice You <span className="text-[#B2EBF9]">Deserve</span> Is Waiting
            </h1>
            <p className="text-xl sm:text-2xl text-[#AEA1EA] max-w-4xl mx-auto leading-relaxed">
              You didn't spend 11+ years in training to run a practice that drains your soul. You deserve a medical practice that grows through raving referrals, operates smoothly with engaged staff, generates prosperity, and gives you joy in serving patients you love.
            </p>
            <p className="text-lg text-white font-medium">
              That practice is possible. We'll show you exactly how to build it.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button
                size="lg"
                className="text-lg px-8 py-6 h-auto bg-[#FB0000] hover:bg-[#FB0000] text-white border-none transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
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
                className="text-lg px-8 py-6 h-auto border-[#B2EBF9] text-[#B2EBF9] hover:bg-[#B2EBF9]/10 hover:text-[#B2EBF9]"
                asChild
                data-testid="button-learn-system"
              >
                <Link href="/services">
                  Learn About The Unified PX System
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Defining Moment Section - WHITE background with dark text */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-black">
            Does This Sound Familiar?
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700">
            <p className="text-lg leading-relaxed mb-4">
              Dr. Sarah Martinez sat in her car in the practice parking lot, unable to go inside. It was 7:15 AM, and her first patient arrived at 7:30. She'd been in practice for 12 years. This should be the peak of her career—but instead, she was fighting back tears.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              The evening before, her practice manager had quit with two weeks' notice—the third manager in 18 months. That morning, her medical assistant had called in sick (again), and she'd woken to a one-star Google review from a patient angry about a 45-minute wait.
            </p>
            <p className="text-lg leading-relaxed mb-4">
              Her husband had gently suggested she seemed burned out. Her daughter had asked, "Mommy, why do you always work?"
            </p>
            <p className="text-lg leading-relaxed font-semibold text-black">
              The worst part? She'd spent $180,000 on medical school and $250,000 starting the practice. She was a good doctor. Her patients got better. So why did it feel like everything was falling apart?
            </p>
          </div>
        </div>
      </section>
      {/* Universal Truth Section - BLACK background */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 text-white">
            You're Not Alone. And <span className="text-[#B2EBF9]">It's Not Your Fault.</span>
          </h2>
          <p className="text-lg text-[#AEA1EA] text-center mb-12 max-w-3xl mx-auto">
            If you're reading this, you probably understand Sarah's pain. You're a medical practice owner or leader who went into medicine to help people—not to manage staff drama, worry about online reviews, or feel trapped in your own practice.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {[
              "You're clinically excellent but business-challenged",
              "You care deeply but feel overwhelmed constantly",
              "You're successful on paper but exhausted in reality",
              "You're working harder than ever but growth has plateaued",
            ].map((item, i) => (
              <div key={i} className="flex items-start space-x-3 p-4 rounded-md bg-white/5 border border-white/10 hover-elevate">
                <CheckCircle2 className="h-6 w-6 text-[#FB0000] flex-shrink-0 mt-0.5" />
                <p className="text-white">{item}</p>
              </div>
            ))}
          </div>
          <div className="bg-[#B2EBF9]/10 border border-[#B2EBF9]/30 rounded-lg p-8">
            <p className="text-lg font-semibold text-white mb-4">
              Here's the truth nobody told you in medical school:
            </p>
            <p className="text-[#AEA1EA] mb-4">
              In today's healthcare market, <strong className="text-white">clinical quality is assumed</strong>. Patient experience is the only differentiator that matters.
            </p>
            <p className="text-[#AEA1EA]">
              Your patients can't judge whether you made the right clinical diagnosis. But they absolutely judge whether your front desk answered pleasantly, how long they waited, if you made eye contact, whether they felt heard, and if your staff remembered their name.
            </p>
            <p className="text-lg font-bold text-[#B2EBF9] mt-4">
              This isn't superficial. This IS healthcare.
            </p>
          </div>
        </div>
      </section>
      {/* Transformation Metrics - WHITE background */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-black">
            Real Practices. Real Transformation. <span className="text-[#FB0000]">Real Numbers.</span>
          </h2>
          <p className="text-lg text-gray-600 text-center mb-16 max-w-3xl mx-auto">
            Our framework has been battle-tested with medical practices across multiple states to achieve:
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {/* Before PXC */}
            <Card className="border-[#FB0000]/50 bg-white">
              <CardHeader>
                <CardTitle className="text-2xl text-[#FB0000]">Before PXC</CardTitle>
                <CardDescription className="text-gray-600">The Chaos You're Living</CardDescription>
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
                  <div key={i} className="flex justify-between py-2 border-b border-gray-200 last:border-0">
                    <span className="text-gray-600">{metric.label}:</span>
                    <span className="font-semibold text-[#FB0000]">{metric.value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* After PXC */}
            <Card className="border-[#B2EBF9]/50 bg-[#B2EBF9]/5">
              <CardHeader>
                <CardTitle className="text-2xl text-[#0075C4]">After PXC</CardTitle>
                <CardDescription className="text-gray-600">The Clarity You Deserve</CardDescription>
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
                  <div key={i} className="flex justify-between py-2 border-b border-gray-200 last:border-0">
                    <span className="text-gray-600">{metric.label}:</span>
                    <span className="font-semibold text-[#0075C4]">{metric.value}</span>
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
              <Card key={i} className="text-center hover-elevate border-gray-200">
                <CardContent className="pt-6">
                  <item.icon className="h-12 w-12 mx-auto mb-4 text-[#FB0000]" />
                  <div className="text-xl mb-2 text-[#00eaff] font-bold">{item.label}</div>
                  <div className="text-sm text-[#2aa2c9]">{item.desc}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      {/* The Unified PX System Overview - BLACK background */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
              What Actually Works: <span className="text-[#B2EBF9]">The Unified PX System</span>
            </h2>
            <p className="text-lg text-[#AEA1EA] max-w-3xl mx-auto">
              At Patient eXperience Consulting, we've cracked the code on practice transformation. Our approach is different because we know this truth: <strong className="text-white">You cannot fix patient experience without first fixing what's happening inside your practice.</strong>
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {[
              {
                title: "The Puzzle Pyramid",
                subtitle: "Deployment Model",
                items: [
                  { label: "ENGAGE", desc: "Build Trust & Activate" },
                  { label: "EDUCATE", desc: "Grow Knowledge & Skills" },
                  { label: "EXCEL", desc: "Optimize & Elevate" },
                ],
              },
              {
                title: "The IMPACT Framework",
                subtitle: "Strategic Blueprint",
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
                title: "The AI-Fueled PX Cycle",
                subtitle: "Sustainability Loop",
                items: [
                  { label: "ENGAGE", desc: "Connect Deeply" },
                  { label: "EDUCATE", desc: "Grow Together" },
                  { label: "EXCEL", desc: "Run Smarter" },
                  { label: "IMPACT", desc: "Lead Change" },
                ],
              },
            ].map((framework, i) => (
              <Card key={i} className="hover-elevate bg-white/5 border-white/10">
                <CardHeader>
                  <CardTitle className="text-[#B2EBF9]">{framework.title}</CardTitle>
                  <CardDescription className="text-[#AEA1EA]">{framework.subtitle}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {framework.items.map((item, j) => (
                      <li key={j} className="flex items-start space-x-2">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#FB0000]/20 flex items-center justify-center text-[#FB0000] font-bold text-sm">
                          {item.label.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold text-sm text-white">{item.label}</div>
                          <div className="text-xs text-[#AEA1EA]">{item.desc}</div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              size="lg" 
              className="bg-[#FB0000] hover:bg-[#FB0000] text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
              asChild 
              data-testid="button-learn-more-system"
            >
              <Link href="/services">
                Learn More About Our System
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      {/* Final CTA Section - BLACK background with red accent elements */}
      <section className="py-20 bg-black border-t border-[#FB0000]/20" id="book-session">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
            Your Next Step: <span className="text-[#B2EBF9]">The Puzzle Pyramid Strategy Session</span>
          </h2>
          <p className="text-lg text-[#AEA1EA] mb-8 max-w-2xl mx-auto">
            Stop struggling alone. Stop implementing tactics without a system. Stop feeling trapped in the practice you built.
          </p>
          
          <Card className="text-left mb-8 bg-white/5 border-white/10">
            <CardContent className="pt-6">
              <p className="font-semibold mb-4 text-white">In 45 minutes, we'll show you:</p>
              <ul className="space-y-3 mb-6">
                {[
                  "Where your practice is leaking time, money, and energy",
                  "The #1 bottleneck holding back your growth",
                  "Quick wins you can implement this week",
                  "Whether The Unified PX System is right for your practice",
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
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-[#FB0000]" />
                      <span className="text-[#AEA1EA]">Completely free</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-[#FB0000]" />
                      <span className="text-[#AEA1EA]">Zero obligation</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-[#FB0000]" />
                      <span className="text-[#AEA1EA]">Tailored to your specific practice</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-[#FB0000]" />
                      <span className="text-[#AEA1EA]">Led by experienced PXC consultants</span>
                    </li>
                  </ul>
                </div>
                <div className="flex items-center justify-center">
                  <div className="bg-[#FB0000]/10 border border-[#FB0000]/30 rounded-lg p-4 text-center">
                    <Award className="h-8 w-8 mx-auto mb-2 text-[#FB0000]" />
                    <p className="text-sm font-semibold text-white">Limited Spots Available</p>
                    <p className="text-xs text-[#AEA1EA]">Serious practice owners/leaders only</p>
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
              Book Your Free Puzzle Pyramid Strategy Session Now
              <ArrowRight className="ml-2 h-6 w-6" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

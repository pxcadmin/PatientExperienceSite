import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Users, TrendingUp, Clock, Star, Zap, BookOpen, Shield, Heart, Target, Sparkles, X, Check, AlertTriangle, Settings, BarChart3, RefreshCw, Award, Flame, Frown, Cog, TrendingDown, ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";

import jenniferHeadshot from "@assets/red_blazer_1765984670936.png";
import unifiedPxcSystem from "@assets/unified_px_system_1765984964786.png";
import impactImage from "@assets/impactLONG_-_Copy_1765984964782.png";
import puzzlePyramidImage from "@assets/7_1765986339940.png";
import patientsTosProfitsImage from "@assets/2_1765986297990.png";
import medStaffTable from "@assets/MED_STAFF_TALKING_AT_TABLE_1765985324650.jpg";
import threeStaffLaughing from "@assets/THREE_MED_STAFF_LAUGHNING_1765985348106.jpg";
import adminAndMa from "@assets/ADMIN_AND_MA_1765985324649.jpg";
import lilGirlDoc from "@assets/lil_girl_doc_1766045950002.jpg";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="flex flex-col">
      {/* Hero Section - Clean Black with Animated Cyan Rings */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-black pt-0 pb-0 mt-[-29px] mb-[-29px]">
        {/* Animated Cyan Ring 1 - Outer Ring with subtle movement */}
        <motion.div 
          className="absolute right-[5%] top-[15%] w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full ring-[12px] ring-[#47d8ff]/40 blur-sm"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ 
            opacity: [0.6, 0.8, 0.6], 
            scale: [0.98, 1.02, 0.98],
            x: [0, 5, 0],
            y: [0, -5, 0]
          }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
        />
        
        {/* Animated Cyan Ring 2 - Inner Ring with pulse */}
        <motion.div 
          className="absolute right-[8%] top-[18%] w-[300px] h-[300px] md:w-[440px] md:h-[440px] rounded-full ring-[6px] ring-[#47d8ff]/60"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: [0.4, 0.9, 0.4], 
            scale: [0.95, 1.05, 0.95],
            x: [0, -3, 0],
            y: [0, 3, 0]
          }}
          transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
        />

        {/* Main Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content - Left Side */}
            <motion.div 
              className="space-y-6 text-center lg:text-left"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            >
              <h1 className="text-4xl sm:text-5xl md:text-6xl tracking-tight font-extrabold">
                <span className="text-white">From Experience Instability to</span> <span className="text-[#FB0000]">Operational Excellence</span>
              </h1>
              <h2 className="text-2xl sm:text-3xl text-[#47d8ff] font-bold">
                Restore Your Medical Practice Without Sacrificing Patient Care
              </h2>
              <p className="text-lg sm:text-xl text-[#AEA1EA] leading-relaxed">
                For Florida medical practice owners and healthcare providers facing burnout, staff turnover, and inconsistent patient experiences — even when clinical care is excellent — there's a proven path to stability.
              </p>
              <p className="text-base text-white/80 leading-relaxed">
                Patient eXperience Consulting (PXC) helps independent practices eliminate experience instability using the <span className="text-[#47d8ff] font-semibold">Unified PX System™</span> — an AI-fueled, people-powered framework built by healthcare insiders with 20+ years of hands-on practice management experience.
              </p>
              
              {/* Trust Badges */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                {[
                  "HIPAA-Compliant Systems",
                  "20+ Years Healthcare Experience",
                  "AI-Powered, Human-Led",
                  "Serving Practices Nationwide",
                ].map((badge, i) => (
                  <span key={i} className="px-3 py-1 bg-[#47d8ff]/20 text-[#47d8ff] text-sm font-medium rounded-full border border-[#47d8ff]/30 flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    {badge}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-2 justify-center lg:justify-start">
                <div className="flex">
                  {[1,2,3,4,5].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <span className="text-white/80 text-sm">4.9/5 Trusted by Leading Medical Practices</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center pt-2">
                <Button
                  size="lg"
                  className="text-lg px-8 py-6 h-auto bg-[#FB0000] hover:bg-[#FB0000] hover:text-white text-black font-extrabold border-none transition-all duration-300 hover:-translate-y-2 hover:scale-110 hover:shadow-[0_12px_40px_rgba(251,0,0,0.7)]"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                  asChild
                  data-testid="button-book-session-hero"
                >
                  <a href="#strategy-session">
                    Book Your Complimentary Puzzle Pyramid Strategy Session
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  className="text-lg px-8 py-6 h-auto bg-[#AEA1EA]/30 border-2 border-[#AEA1EA] text-white font-bold transition-all duration-300 hover:bg-[#AEA1EA] hover:text-black hover:border-[#AEA1EA] hover:-translate-y-2 hover:scale-110 hover:shadow-[0_12px_40px_rgba(174,161,234,0.5)]"
                  style={{ fontFamily: "'Nunito', sans-serif" }}
                  asChild
                  data-testid="button-free-assessment"
                >
                  <Link href="/contact">
                    Take the Free 2-Minute AI Readiness Assessment
                  </Link>
                </Button>
              </div>
              
              {/* Guarantee */}
              <div className="pt-4 border-t border-white/10">
                <p className="text-white font-bold text-sm">No contracts. No hidden fees. Zero failed implementations.</p>
                <p className="text-white/70 text-xs mt-1">Your results are our guarantee: If you implement our strategies and don't see measurable improvement in patient engagement, staff retention, or workflow efficiency within 90 days, we'll work with you until you do — at no additional cost.</p>
              </div>
            </motion.div>

            {/* Image with Dramatic Framing - Right Side */}
            <motion.div 
              className="hidden lg:flex justify-center lg:justify-end"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
            >
              <div className="relative">
                {/* Layered Frame Effect */}
                {/* Back Frame - Red offset */}
                <div className="absolute -top-6 -left-6 w-full h-full bg-gradient-to-br from-[#FB0000]/60 to-[#FB0000]/20 rounded-2xl rotate-3" />
                
                {/* Middle Frame - Cyan border glow */}
                <div className="absolute -top-3 -right-3 w-full h-full border-4 border-[#47d8ff]/60 rounded-2xl -rotate-2 shadow-[0_0_40px_rgba(71,216,255,0.3)]" />
                
                {/* Image Container */}
                <div className="relative bg-black/40 rounded-2xl p-2 border border-white/20 shadow-[0_25px_60px_rgba(0,0,0,0.7)]">
                  <img 
                    src={lilGirlDoc} 
                    alt="Future of Healthcare - Young girl dressed as a doctor examining with magnifying glass" 
                    className="max-h-[550px] w-auto object-contain rounded-xl"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Bottom Gradient Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
      </section>

      {/* Problem Section - Experience Instability */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 opacity-15">
          <img src={medStaffTable} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-6 text-black">
            Your Practice Isn't Broken — It's Overloaded by <span className="text-[#FB0000]">Experience Instability</span>
          </h2>
          <p className="text-lg text-gray-600 text-center mb-8 max-w-3xl mx-auto">
            If your practice feels harder than it should — even though you're delivering excellent clinical care — you're experiencing what we call <strong>experience instability</strong>.
          </p>
          
          {/* Definition Box */}
          <div className="bg-black rounded-lg p-6 mb-12 border-l-4 border-[#47d8ff]">
            <h3 className="text-xl font-bold text-[#47d8ff] mb-2">What is Experience Instability?</h3>
            <p className="text-white">
              <strong>Experience instability occurs when leadership strain, cultural friction, and operational overload create inconsistent patient interactions, internal burnout, and reputational damage — even when clinical care is excellent.</strong>
            </p>
          </div>

          <h3 className="text-2xl font-bold text-center mb-8 text-black">Does This Sound Familiar?</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {/* Leadership Overwhelm */}
            <Card className="bg-[#87e5ff1a] border-[#47d8ff]/30">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Flame className="h-6 w-6 text-[#FB0000]" />
                  <CardTitle className="text-lg text-black">Leadership Overwhelm</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  "You're stuck managing day-to-day fires instead of leading strategic growth",
                  "Decision-making falls entirely on you — creating bottlenecks and exhaustion",
                  "You have the title but lack the systems to actually lead",
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-2">
                    <AlertTriangle className="h-4 w-4 text-[#FB0000] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Staff Disengagement */}
            <Card className="bg-[#87e5ff1a] border-[#47d8ff]/30">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Frown className="h-6 w-6 text-[#FB0000]" />
                  <CardTitle className="text-lg text-black">Staff Disengagement & Turnover</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  "Talented team members leave after 6-18 months, draining resources and morale",
                  "Staff feel overwhelmed, underappreciated, and disconnected from the mission",
                  "Training new employees feels endless — and they still don't \"get it\"",
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-2">
                    <AlertTriangle className="h-4 w-4 text-[#FB0000] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Inconsistent Patient Experience */}
            <Card className="bg-[#87e5ff1a] border-[#47d8ff]/30">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Users className="h-6 w-6 text-[#FB0000]" />
                  <CardTitle className="text-lg text-black">Inconsistent Patient Experience</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  "Patient satisfaction varies wildly depending on who's working that day",
                  "Online reviews mention long waits, poor communication, and feeling rushed",
                  "Referrals have plateaued despite excellent clinical outcomes",
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-2">
                    <AlertTriangle className="h-4 w-4 text-[#FB0000] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Operational Chaos */}
            <Card className="bg-[#87e5ff1a] border-[#47d8ff]/30">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <Cog className="h-6 w-6 text-[#FB0000]" />
                  <CardTitle className="text-lg text-black">Operational Chaos</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                {[
                  "Every workflow relies on specific people — when they're out, things collapse",
                  "Technology promised to help but added complexity and frustration",
                  "Administrative tasks bury providers who should be focused on patients",
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-2">
                    <AlertTriangle className="h-4 w-4 text-[#FB0000] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Stalled Growth */}
            <Card className="bg-[#87e5ff1a] border-[#47d8ff]/30 md:col-span-2 lg:col-span-2">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-2">
                  <TrendingDown className="h-6 w-6 text-[#FB0000]" />
                  <CardTitle className="text-lg text-black">Stalled Growth & Profitability Pressure</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    "Revenue has plateaued despite working harder and longer hours",
                    "You're leaving money on the table through missed charges, no-shows, and inefficiency",
                    "Growth feels impossible without sacrificing quality or your sanity",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start space-x-2">
                      <AlertTriangle className="h-4 w-4 text-[#FB0000] flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="bg-black rounded-lg p-8 text-center">
            <p className="text-xl font-bold text-white mb-4">
              This is not a people problem. This is not a clinical problem. <span className="text-[#47d8ff]">This is an experience stability problem.</span>
            </p>
            <p className="text-[#AEA1EA]">
              And it's solvable — systematically, sustainably, and without burning out your team.
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section - Unified PX System */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={threeStaffLaughing} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
              Introducing the <span className="text-[#47d8ff]">Unified PX System™</span>
            </h2>
            <p className="text-lg text-[#AEA1EA] max-w-3xl mx-auto">
              A Proprietary, AI-Powered Framework That Stabilizes the Entire Experience Ecosystem of Your Practice
            </p>
            <p className="text-base text-white/80 mt-4 max-w-3xl mx-auto">
              Unlike traditional healthcare consultants who chase symptoms, PXC installs systems that create lasting stability across leadership, culture, operations, and patient interactions.
            </p>
          </div>

          {/* Unified PXC System Image */}
          <div className="mb-16 flex justify-center">
            <img 
              src={unifiedPxcSystem} 
              alt="Unified PXC System Touchpoints" 
              className="max-w-full md:max-w-2xl rounded-lg shadow-xl"
            />
          </div>

          <h3 className="text-2xl font-bold text-center mb-10 text-white">How the Unified PX System™ Works</h3>
          <p className="text-center text-[#AEA1EA] mb-10 max-w-3xl mx-auto">
            The Unified PX System™ integrates three proprietary frameworks that work together to eliminate experience instability:
          </p>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* The Puzzle Pyramid */}
            <Card className="bg-white/5 border-[#0075C4]/30 border-2 overflow-hidden">
              <div className="h-48 overflow-hidden bg-black">
                <img src={puzzlePyramidImage} alt="Puzzle Pyramid" className="w-full h-full object-contain" />
              </div>
              <CardHeader className="text-center">
                <Sparkles className="h-10 w-10 mx-auto mb-2 text-[#0075C4]" />
                <CardTitle className="text-[#47d8ff]">The Puzzle Pyramid™</CardTitle>
                <CardDescription className="text-[#AEA1EA]">Deployment Model — How transformation happens</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {[
                    { phase: "ENGAGE", desc: "Build trust and activate collaboration. Patients feel heard. Staff feel valued. Momentum begins." },
                    { phase: "EDUCATE", desc: "Grow knowledge and skills through leadership development, staff training, and patient education." },
                    { phase: "EXCEL", desc: "Optimize and elevate with AI-driven workflows, efficiency improvements, and elevated satisfaction." },
                  ].map((item, i) => (
                    <li key={i} className="p-3 bg-white/5 rounded-lg border border-white/10">
                      <div className="font-bold text-[#0075C4] text-sm">→ {item.phase}</div>
                      <div className="text-xs text-white/80 mt-1">{item.desc}</div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* The IMPACT Framework */}
            <Card className="bg-white/5 border-[#FB0000]/30 border-2 overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img src={impactImage} alt="IMPACT Framework" className="w-full h-full object-contain bg-black" />
              </div>
              <CardHeader className="text-center">
                <Target className="h-10 w-10 mx-auto mb-2 text-[#FB0000]" />
                <CardTitle className="text-[#47d8ff]">The IMPACT Framework™</CardTitle>
                <CardDescription className="text-[#AEA1EA]">Strategic Blueprint — What to focus on</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {[
                    { letter: "I", text: "ntelligent Assessment & Integration" },
                    { letter: "M", text: "indful Leadership Development" },
                    { letter: "P", text: "atient-Centric Experience Optimization" },
                    { letter: "A", text: "utomated Workflow Excellence" },
                    { letter: "C", text: "ultural Transformation & Engagement" },
                    { letter: "T", text: "ransformational Results & Sustainability" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <span className="w-6 h-6 rounded-full bg-[#FB0000] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                        {item.letter}
                      </span>
                      <span className="text-xs text-white/80">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* AI-Fueled PX Cycle */}
            <Card className="bg-white/5 border-[#AEA1EA]/50 border-2 overflow-hidden">
              <div className="h-48 overflow-hidden bg-[#B2EBF9]">
                <img src={patientsTosProfitsImage} alt="AI-Fueled PX Cycle" className="w-full h-full object-contain" />
              </div>
              <CardHeader className="text-center">
                <RefreshCw className="h-10 w-10 mx-auto mb-2 text-[#AEA1EA]" />
                <CardTitle className="text-[#47d8ff]">AI-Fueled People-Powered PX Cycle™</CardTitle>
                <CardDescription className="text-[#AEA1EA]">Sustainability Loop — How excellence compounds</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-white/80 mb-4">
                  The cycle flows: <span className="text-[#47d8ff] font-bold">ENGAGE → EDUCATE → EXCEL → IMPACT</span>, with ongoing assessment and optimization ensuring improvements don't fade — they multiply.
                </p>
                <div className="p-3 bg-[#AEA1EA]/10 rounded-lg border border-[#AEA1EA]/30">
                  <p className="text-xs text-center text-white">
                    At the center: <span className="font-bold text-[#47d8ff]">The Patient-Staff Powerhouse™</span> — where practices lock in long-term results through thriving culture, loyal patients, and scalable operations.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Benefits */}
          <div className="bg-white/5 rounded-lg p-8 border border-white/10">
            <h3 className="text-xl font-bold text-center mb-6 text-[#47d8ff]">What This System Creates for Your Practice</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { text: "Reduced cognitive load — Leaders can actually lead instead of firefighting" },
                { text: "Experience consistency — Every patient interaction meets your standards, regardless of who's working" },
                { text: "Restored leadership clarity — Clear systems, roles, and accountability replace confusion" },
                { text: "Sustainable improvement — Changes stick because they're built into operations, not dependent on willpower" },
                { text: "Measurable ROI — Every initiative tracked through KPIs that matter to your bottom line and your sanity" },
              ].map((item, i) => (
                <div key={i} className="flex items-start space-x-2">
                  <CheckCircle2 className="h-5 w-5 text-[#47d8ff] flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center mt-10">
            <Button 
              size="lg" 
              className="bg-[#FB0000] hover:bg-[#FB0000] text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
              asChild 
              data-testid="button-strategy-session-system"
            >
              <a href="#strategy-session">
                See How This Works for Your Practice — Book Your Free Strategy Session
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Transformation Methodology - Puzzle Pyramid Phases */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              Our Proven Deployment Model: <span className="text-[#FB0000]">The Puzzle Pyramid™</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Every practice transformation follows our systematic, three-phase approach that ensures adoption, alignment, and long-term success.
            </p>
          </div>

          <div className="space-y-8">
            {/* Phase 1: ENGAGE */}
            <Card className="border-2 border-[#47d8ff]/30 bg-[#47d8ff]/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#47d8ff] text-white flex items-center justify-center text-2xl font-bold">1</div>
                  <div>
                    <CardTitle className="text-2xl text-black">ENGAGE — Improve Patient & Staff Connection</CardTitle>
                    <CardDescription className="text-gray-600">Goal: Align leadership, build trust, and clarify root issues causing experience instability.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-black mb-3">What Happens:</h4>
                    <ul className="space-y-2">
                      {[
                        "Comprehensive practice assessment identifying bottlenecks in leadership, culture, and operations",
                        "Staff and patient engagement baseline measurement",
                        "Quick-win implementation to build momentum and demonstrate results",
                        "Communication protocol development for consistent patient interactions",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <CheckCircle2 className="h-4 w-4 text-[#47d8ff] flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-black mb-3">Outcomes:</h4>
                    <ul className="space-y-2">
                      {[
                        "Clear visibility into where time, money, and energy are leaking",
                        "Staff buy-in through feeling heard and valued in the process",
                        "Immediate improvements in patient communication",
                        "Foundation of trust for deeper transformation",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <Star className="h-4 w-4 text-[#FB0000] flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Phase 2: EDUCATE */}
            <Card className="border-2 border-[#FB0000]/30 bg-[#FB0000]/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#FB0000] text-white flex items-center justify-center text-2xl font-bold">2</div>
                  <div>
                    <CardTitle className="text-2xl text-black">EDUCATE — Train Leaders, Fix Culture, Redesign Workflows</CardTitle>
                    <CardDescription className="text-gray-600">Goal: Create shared language, structure, and operational clarity across your entire practice.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-black mb-3">What Happens:</h4>
                    <ul className="space-y-2">
                      {[
                        "Leadership development training — emotional intelligence, accountability systems, decision frameworks",
                        "Staff skills training — patient engagement, workflow optimization, technology adoption",
                        "Culture redesign workshops — values clarification, recognition systems, conflict resolution",
                        "Standard operating procedure development for consistency",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <CheckCircle2 className="h-4 w-4 text-[#FB0000] flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-black mb-3">Outcomes:</h4>
                    <ul className="space-y-2">
                      {[
                        "Leaders equipped to inspire rather than micromanage",
                        "Staff empowered with skills and systems to deliver excellence",
                        "Cultural transformation from survival mode to thriving environment",
                        "Workflow clarity that reduces errors and frustration",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <Star className="h-4 w-4 text-[#0075C4] flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Phase 3: EXCEL */}
            <Card className="border-2 border-[#0075C4]/30 bg-[#0075C4]/5">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#0075C4] text-white flex items-center justify-center text-2xl font-bold">3</div>
                  <div>
                    <CardTitle className="text-2xl text-black">EXCEL — Implement AI-Powered Automations & Full Practice Optimization</CardTitle>
                    <CardDescription className="text-gray-600">Goal: Optimize workflows, elevate patient experience, and achieve measurable performance gains.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-black mb-3">What Happens:</h4>
                    <ul className="space-y-2">
                      {[
                        "AI workflow integration — intelligent scheduling, automated patient communications, predictive analytics",
                        "Custom AI tool development for your practice's specific needs",
                        "Full operational optimization — wait time reduction, throughput improvement, resource utilization",
                        "Performance dashboard implementation for ongoing KPI monitoring",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <CheckCircle2 className="h-4 w-4 text-[#0075C4] flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-black mb-3">Outcomes:</h4>
                    <ul className="space-y-2">
                      {[
                        "10-20 hours per week reclaimed for providers through automation",
                        "Consistent, exceptional patient experiences at every touchpoint",
                        "Data-driven decision making replacing guesswork",
                        "Scalable systems that grow with your practice",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start space-x-2">
                          <Star className="h-4 w-4 text-[#AEA1EA] flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <p className="text-xl font-bold text-black mb-6">
              Because when patients are engaged, staff are empowered, and systems are automated... <span className="text-[#FB0000]">providers get their lives back.</span>
            </p>
            <Button 
              size="lg" 
              className="bg-[#FB0000] hover:bg-[#FB0000] text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
              asChild 
              data-testid="button-start-restoration"
            >
              <a href="#strategy-session">
                Start Your Practice Restoration — Book Free Session
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Results & Social Proof */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={adminAndMa} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
              The Proof Is in the <span className="text-[#47d8ff]">Practice</span>
            </h2>
            <p className="text-lg text-[#AEA1EA]">Real practices. Real transformation. Real numbers.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              { value: "23%", label: "Average revenue increase within 6 months" },
              { value: "43%", label: "Reduction in burnout metrics in 120 days" },
              { value: "15-Point", label: "Rise in patient satisfaction scores" },
              { value: "68%", label: "Average recovery of lost revenue within year one" },
              { value: "10-20 Hours", label: "Per week reclaimed for providers through AI automation" },
              { value: "40-70%", label: "Reduction in staff turnover — saving $50K-$150K annually" },
            ].map((item, i) => (
              <Card key={i} className="text-center bg-white/5 border-white/10">
                <CardContent className="pt-6">
                  <div className="text-4xl font-bold mb-2 text-[#47d8ff]">{item.value}</div>
                  <div className="text-sm text-[#AEA1EA]">{item.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Testimonials */}
          <h3 className="text-2xl font-bold text-center mb-8 text-white">What Practice Leaders Are Saying</h3>
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            {[
              { text: "Our staff went from burned out to energized. NPS scores up 35%. We finally feel in control.", attribution: "Practice Manager, Bradenton, FL" },
              { text: "We tried everything else. Only PXC delivered a lasting change — and we saw ROI in under 12 weeks.", attribution: "Lead Physician, Specialty Clinic, Tampa" },
              { text: "Jennifer's frameworks gave us the structure we desperately needed. Patient complaints dropped by 60%, and our team actually enjoys coming to work again.", attribution: "Medical Practice Owner, Central Florida" },
            ].map((item, i) => (
              <Card key={i} className="bg-white/5 border-white/10">
                <CardContent className="pt-6">
                  <p className="text-white mb-4 italic">"{item.text}"</p>
                  <p className="text-[#47d8ff] text-sm font-medium">— {item.attribution}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Before/After Comparison */}
          <h3 className="text-2xl font-bold text-center mb-8 text-white">Before PXC vs. After PXC</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="bg-[#FB0000]/10 border-[#FB0000]/30 border-2">
              <CardHeader>
                <CardTitle className="text-[#FB0000] text-center">BEFORE PXC</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Staff turnover: 40-60% annually",
                  "Patient wait times: 30-45 minutes",
                  "No-show rate: 12-15%",
                  "Online rating: 3.2 stars",
                  "New patient growth: Flat or declining",
                  "Owner stress level: Maximum",
                  "Provider hours: 60+ hours/week",
                  "Workflow: Chaos and firefighting",
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <X className="h-4 w-4 text-[#FB0000] flex-shrink-0" />
                    <span className="text-sm text-white">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-[#47d8ff]/10 border-[#47d8ff]/30 border-2">
              <CardHeader>
                <CardTitle className="text-[#47d8ff] text-center">AFTER PXC</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Staff turnover: 10-20% annually",
                  "Patient wait times: 10-15 minutes",
                  "No-show rate: 2-4%",
                  "Online rating: 4.7+ stars",
                  "New patient growth: 25-60% increase",
                  "Owner stress level: Manageable and sustainable",
                  "Provider hours: 45-50 hours/week",
                  "Workflow: Systematic and predictable",
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-[#47d8ff] flex-shrink-0" />
                    <span className="text-sm text-white">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <p className="text-center mt-10 text-xl font-bold text-white">
            <span className="text-[#47d8ff]">These aren't projections — they're outcomes.</span><br/>
            Growth follows stability, not the other way around.
          </p>
        </div>
      </section>

      {/* Why PXC Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              Why <span className="text-[#FB0000]">PXC</span> Is Different
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We've sat where you sit — in the exam room, the boardroom, and the 11 p.m. inbox.
            </p>
          </div>

          {/* Differentiators */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              {
                icon: Award,
                title: "Built by Healthcare Insiders, Not Theorists",
                description: "Founded by Jennifer Radu with 20+ years of hands-on medical practice management experience. We've lived the chaos firsthand.",
                highlight: "We understand the reality of a Tuesday at 3:17 PM when everything breaks at once.",
              },
              {
                icon: Settings,
                title: "AI-Powered, People-First",
                description: "We use AI not to replace human connection, but to free it — eliminating administrative bottlenecks so staff have more time to care.",
                highlight: "Technology serves your team, not the other way around.",
              },
              {
                icon: Zap,
                title: "Hands-On Implementation, Not Consultant Theater",
                description: "We don't hand you binders and disappear. We roll up our sleeves and implement alongside your team using proven playbooks.",
                highlight: "Real change happens, not just good intentions.",
              },
              {
                icon: BarChart3,
                title: "Data-Driven & Results-Guaranteed",
                description: "Every initiative is tied to measurable KPIs. If you don't see results, we keep working until you do.",
                highlight: "Your investment is protected with accountability.",
              },
              {
                icon: RefreshCw,
                title: "Systems That Sustain, Not Fade",
                description: "Our frameworks are designed to evolve with your practice through ongoing community support and innovation updates.",
                highlight: "The transformation compounds instead of regressing.",
              },
            ].map((item, i) => (
              <Card key={i} className="hover-elevate border-gray-200">
                <CardHeader>
                  <item.icon className="h-10 w-10 text-[#FB0000] mb-2" />
                  <CardTitle className="text-lg text-black">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                  <p className="text-sm font-semibold text-[#0075C4]">This means: {item.highlight}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Competitive Comparison Table */}
          <h3 className="text-2xl font-bold text-center mb-8 text-black">PXC vs. Everyone Else</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left p-4 border border-gray-200 font-semibold text-black bg-gray-100">Feature</th>
                  <th className="text-center p-4 bg-[#47d8ff]/20 border border-gray-200 font-bold text-black">PXC</th>
                  <th className="text-center p-4 border border-gray-200 font-semibold bg-gray-100 text-black">Big Consulting Firms</th>
                  <th className="text-center p-4 border border-gray-200 font-semibold bg-gray-100 text-black">Generic EMR Vendors</th>
                  <th className="text-center p-4 border border-gray-200 font-semibold bg-gray-100 text-black">Temp Incentive Programs</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "Proven, Specialty Framework", pxc: true, big: false, emr: false, temp: false },
                  { feature: "AI-Powered Workflow Audit", pxc: true, big: false, emr: "partial", temp: false },
                  { feature: "Founder-Led Partnership", pxc: true, big: false, emr: false, temp: false },
                  { feature: "Florida/Tampa Bay Focus", pxc: true, big: false, emr: false, temp: false },
                  { feature: "Lasting Staff Buy-In", pxc: true, big: false, emr: false, temp: false },
                  { feature: "Rapid ROI, Tracked Quarterly", pxc: true, big: false, emr: false, temp: false },
                  { feature: "Hands-On Implementation", pxc: true, big: "partial", emr: false, temp: false },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="p-4 border border-gray-200 text-gray-700">{row.feature}</td>
                    <td className="p-4 border border-gray-200 text-center bg-[#47d8ff]/10">
                      <Check className="h-6 w-6 text-[#47d8ff] mx-auto" />
                    </td>
                    <td className="p-4 border border-gray-200 text-center">
                      {row.big === "partial" ? (
                        <span className="text-yellow-500 text-sm">Partial</span>
                      ) : row.big ? (
                        <Check className="h-6 w-6 text-green-500 mx-auto" />
                      ) : (
                        <X className="h-6 w-6 text-[#FB0000] mx-auto" />
                      )}
                    </td>
                    <td className="p-4 border border-gray-200 text-center">
                      {row.emr === "partial" ? (
                        <span className="text-yellow-500 text-sm">Partial</span>
                      ) : row.emr ? (
                        <Check className="h-6 w-6 text-green-500 mx-auto" />
                      ) : (
                        <X className="h-6 w-6 text-[#FB0000] mx-auto" />
                      )}
                    </td>
                    <td className="p-4 border border-gray-200 text-center">
                      {row.temp ? (
                        <Check className="h-6 w-6 text-green-500 mx-auto" />
                      ) : (
                        <X className="h-6 w-6 text-[#FB0000] mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 bg-black rounded-lg p-8 text-center">
            <p className="text-xl text-white">
              Other firms study healthcare. <span className="text-[#47d8ff] font-bold">We've run healthcare.</span>
            </p>
            <p className="text-[#AEA1EA] mt-2">
              That's why practices across Florida and beyond call PXC the <span className="text-[#FB0000] font-semibold">AI-Fueled Healthcare Authority™</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-[#0075C4]/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              Choose the Piece of the Puzzle That <span className="text-[#FB0000]">Fits Your Practice Today</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Every practice is at a different stage. We've created three proven pathways to meet you where you are:
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Engage Essentials */}
            <Card className="border-2 border-[#47d8ff]/30 hover-elevate">
              <CardHeader className="text-center">
                <div className="inline-block px-3 py-1 bg-[#47d8ff] text-white text-sm font-bold rounded-full mb-2">ENGAGE</div>
                <CardTitle className="text-xl text-black">Engage Essentials™</CardTitle>
                <CardDescription className="text-gray-600">Lay the First Piece of the Puzzle (DIY)</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4"><strong>Best for:</strong> Practices ready to start improving on their own with expert guidance and templates</p>
                <h4 className="font-bold text-black mb-2 text-sm">What's Included:</h4>
                <ul className="space-y-2 mb-4">
                  {[
                    "Online course: Patient & Staff Engagement Fundamentals",
                    "Communication protocol templates",
                    "Patient feedback system setup guide",
                    "Staff recognition framework",
                    "Access to Practice Professionals Playground™ community",
                    "Monthly group Q&A sessions",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-[#47d8ff] flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-center pt-4 border-t border-gray-200">
                  <p className="text-2xl font-bold text-black">$97–$297<span className="text-sm font-normal">/month</span></p>
                </div>
              </CardContent>
            </Card>

            {/* Educate Advantage */}
            <Card className="border-2 border-[#FB0000] hover-elevate relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-[#FB0000] text-white text-sm font-bold rounded-full">
                MOST POPULAR
              </div>
              <CardHeader className="text-center pt-8">
                <div className="inline-block px-3 py-1 bg-[#FB0000] text-white text-sm font-bold rounded-full mb-2">EDUCATE</div>
                <CardTitle className="text-xl text-black">Educate Advantage™</CardTitle>
                <CardDescription className="text-gray-600">Put the Pieces Together with Guided Support (DWY Hybrid)</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4"><strong>Best for:</strong> Practices ready for operational + culture change with hands-on implementation support</p>
                <h4 className="font-bold text-black mb-2 text-sm">What's Included:</h4>
                <ul className="space-y-2 mb-4">
                  {[
                    "Everything in Engage Essentials, plus:",
                    "Bi-weekly group coaching calls with Jennifer Radu",
                    "Leadership development training program (6 modules)",
                    "Workflow optimization audit and redesign",
                    "Custom AI tool recommendations and setup assistance",
                    "Staff training workshops (virtual or in-person)",
                    "30-day implementation accountability",
                    "KPI dashboard setup and quarterly reviews",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-[#FB0000] flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-center pt-4 border-t border-gray-200">
                  <p className="text-2xl font-bold text-black">$2,000–$5,000</p>
                  <p className="text-sm text-gray-500">per practice (6-month program)</p>
                </div>
              </CardContent>
            </Card>

            {/* Excel Transformation */}
            <Card className="border-2 border-[#AEA1EA]/50 hover-elevate">
              <CardHeader className="text-center">
                <div className="inline-block px-3 py-1 bg-[#AEA1EA] text-white text-sm font-bold rounded-full mb-2">EXCEL</div>
                <CardTitle className="text-xl text-black">Excel Transformation™</CardTitle>
                <CardDescription className="text-gray-600">Complete the Puzzle and Unlock Practice Freedom (DFY Flagship)</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4"><strong>Best for:</strong> Practices committed to comprehensive transformation and becoming a Patient-Staff Powerhouse™</p>
                <h4 className="font-bold text-black mb-2 text-sm">What's Included:</h4>
                <ul className="space-y-2 mb-4">
                  {[
                    "Everything in Educate Advantage, plus:",
                    "Full 6–12 month done-for-you implementation",
                    "Custom AI workflow development and integration",
                    "On-site practice assessment and optimization",
                    "1:1 executive coaching for practice owner/medical director",
                    "Complete culture transformation program",
                    "Advanced patient experience systems",
                    "Priority support and quarterly strategy sessions",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start space-x-2">
                      <CheckCircle2 className="h-4 w-4 text-[#AEA1EA] flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="text-center pt-4 border-t border-gray-200">
                  <p className="text-2xl font-bold text-black">$5,000–$15,000<span className="text-sm font-normal">/month</span></p>
                  <p className="text-sm text-gray-500">(12-month partnership)</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Practice Professionals Playground */}
          <Card className="bg-black border-none">
            <CardContent className="pt-6">
              <div className="flex items-center justify-center gap-2 mb-4">
                <RefreshCw className="h-6 w-6 text-[#47d8ff]" />
                <h3 className="text-xl font-bold text-white">Sustain Your Success: Practice Professionals Playground™</h3>
              </div>
              <p className="text-center text-[#AEA1EA] mb-6">
                After completing any transformation tier, join our ongoing community for continuous improvement, peer collaboration, and innovation updates.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
                {[
                  "Monthly mastercourse and training materials",
                  "Templates, tools, and automation updates",
                  "Group coaching calls and peer networking",
                  "Early access to new AI tools and frameworks",
                  "Annual Practice Excellence Summit invitation",
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-[#47d8ff] flex-shrink-0" />
                    <span className="text-xs text-white">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-center text-[#47d8ff] font-bold">$197/month or $1,997/year</p>
            </CardContent>
          </Card>

          <div className="text-center mt-10">
            <Button 
              size="lg" 
              className="bg-[#FB0000] hover:bg-[#FB0000] text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
              asChild 
              data-testid="button-not-sure-path"
            >
              <a href="#strategy-session">
                Not Sure Which Path Is Right? Book Your Free Strategy Session
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* About Jennifer Radu - BLACK background */}
      <section className="py-20 bg-black">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Jennifer's Headshot */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <div className="w-64 h-80 md:w-80 md:h-96 rounded-xl overflow-hidden border-4 border-[#FB0000]/50 shadow-2xl">
                  <img 
                    src={jenniferHeadshot} 
                    alt="Jennifer Radu - CEO & Founder of Patient eXperience Consulting" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-[#FB0000] text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                  AI Authority Leader
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
                Meet <span className="text-[#47d8ff]">Jennifer Radu</span>
              </h2>
              <p className="text-lg text-[#AEA1EA] mb-4">
                With over 20 years of frontline healthcare experience—from elementary school teacher to managing 8 urgent care clinics simultaneously—I've seen the chaos firsthand.
              </p>
              <p className="text-lg text-[#AEA1EA] mb-4">
                I watched brilliant providers stuck in "survival mode," dealing with constant firefighting, staff burnout, and disorganized workflows that distract from patient care.
              </p>
              <p className="text-lg text-white mb-6 font-medium">
                I started Patient eXperience Consulting because I realized most practices were trying to solve deep, systemic issues with band-aid solutions. I wanted to build the system I wished I had—one that addresses root causes so providers can finally reclaim control.
              </p>
              <div className="flex flex-wrap gap-3 mb-6">
                {[
                  "200+ Professionals Trained",
                  "UCAOA Accreditation Expert",
                  "Published Author",
                  "AI Integration Pioneer",
                  "P.X. Expert",
                ].map((item, i) => (
                  <span key={i} className="px-3 py-1 bg-[#FB0000]/20 text-[#FB0000] text-sm font-medium rounded-full border border-[#FB0000]/30">
                    {item}
                  </span>
                ))}
              </div>
              <blockquote className="border-l-4 border-[#47d8ff] pl-4 italic text-[#AEA1EA]">
                "I am on a mission to reignite the passion that drew providers to medicine in the first place. With the right systems and the right heart, we can build a healthcare future that is as compassionate as it is cutting-edge."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Strategy Session Section */}
      <section className="py-20 bg-white" id="strategy-session">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              The Fastest Path From <span className="text-[#FB0000]">Burnout</span> to <span className="text-[#47d8ff]">Breakthrough</span>
            </h2>
          </div>

          {/* Process Steps */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {[
              {
                step: "1",
                title: "Book Your Free Puzzle Pyramid Strategy Session",
                description: "45-minute interactive diagnostic where we identify exactly where your practice is leaking time, money, and energy — and create your custom roadmap.",
              },
              {
                step: "2",
                title: "Get Your Personalized Practice Diagnosis & Roadmap",
                description: "Receive clear insights into your #1 bottleneck, quick wins you can implement immediately, and a tailored transformation plan.",
              },
              {
                step: "3",
                title: "Implement Quick Wins + Long-Term Systems with PXC",
                description: "Choose your pathway (Engage, Educate, or Excel) and start seeing measurable improvements within the first 30 days.",
              },
            ].map((item, i) => (
              <Card key={i} className="text-center border-2 border-gray-200">
                <CardContent className="pt-6">
                  <div className="w-12 h-12 rounded-full bg-[#FB0000] text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-bold text-black mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* What You'll Walk Away With */}
          <Card className="bg-[#c9a3ff3d] border-[#AEA1EA]/30 mb-8">
            <CardContent className="pt-6">
              <h3 className="font-bold text-black mb-4 text-center text-xl">What You'll Walk Away With:</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {[
                  "Clear roadmap tailored specifically to your practice's challenges",
                  "Identification of hidden leaks in time, money, and energy",
                  "Quick wins you can implement this week",
                  "Honest assessment of whether The Unified PX System™ is right for you",
                  "No pressure, no obligation — just pure value",
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="h-5 w-5 text-[#FB0000] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-center font-bold text-black text-lg">Valued at $1,200 — Yours complimentary</p>
            </CardContent>
          </Card>

          <div className="text-center">
            <h3 className="text-2xl font-bold text-black mb-4">This Is Your Moment to Restore What Burnout Stole</h3>
            <p className="text-gray-600 mb-6">Your patients. Your team. Your peace of mind. All waiting on the other side of one call.</p>
            
            <Button
              size="lg"
              className="text-lg px-10 py-7 h-auto bg-[#FB0000] hover:bg-[#FB0000] text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
              asChild
              data-testid="button-book-strategy-session"
            >
              <Link href="/contact">
                Book Your Free Puzzle Pyramid Strategy Session Now
                <ArrowRight className="ml-2 h-6 w-6" />
              </Link>
            </Button>

            <p className="mt-4 text-sm text-gray-500 flex items-center justify-center gap-1">
              <AlertTriangle className="h-4 w-4 text-[#FB0000]" />
              Limited spots available. We only accept practices we know we can help.
            </p>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <p className="font-semibold text-black mb-2">Prefer to self-assess first?</p>
              <Button variant="outline" className="border-[#AEA1EA] text-[#AEA1EA] hover:bg-[#AEA1EA] hover:text-white" asChild>
                <Link href="/contact">
                  Take the 2-Minute AI Readiness Assessment
                </Link>
              </Button>
              <p className="text-xs text-gray-500 mt-2">Receive your personalized Practice Transformation PDF Report instantly</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              Frequently Asked <span className="text-[#FB0000]">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {[
              {
                question: "Will my team actually get on board with these changes?",
                answer: "Absolutely. Our \"Engage\" phase specifically starts with staff voices and builds buy-in from day one. Unlike top-down mandates that create resistance, we involve your team in identifying problems and co-creating solutions. This approach generates ownership, not compliance. We guarantee engagement because we've designed the process specifically to earn it.",
              },
              {
                question: "How long until we see measurable results?",
                answer: "Most practices report visible improvements within the first 30 days — better communication, reduced friction, clearer workflows. Measurable KPI improvements (patient satisfaction scores, staff engagement metrics, operational efficiency) typically appear within 60-90 days. Full transformation results compound over 6-12 months.",
              },
              {
                question: "Is this just more theory, or do you actually implement?",
                answer: "We implement. PXC goes far beyond consulting or training. We partner with you hands-on using templated playbooks, step-by-step protocols, and accountability systems. You get implementation support, results dashboards, ongoing optimization — not binders that collect dust.",
              },
              {
                question: "What makes PXC different from other healthcare consultants?",
                answer: "Five key differences: (1) Built by practitioners with 20+ years inside medical practices, not theorists; (2) Proprietary frameworks (Unified PX System™) proven across multiple specialties; (3) AI-powered but people-first approach; (4) Hands-on implementation, not just advice; (5) Results-guaranteed with ongoing accountability.",
              },
              {
                question: "Can you handle the complexity of our specialty?",
                answer: "Yes. Our founder and team have worked across primary care, specialty practices, urgent care, and multi-specialty groups. Every PXC roadmap is custom-built around your specific clinical workflows, patient population, and operational realities. We don't apply generic solutions — we engineer fit-for-purpose systems.",
              },
              {
                question: "What if we've already tried consultants and nothing worked?",
                answer: "You're not alone — most practices have consultant fatigue from programs that promised transformation but delivered presentations. PXC is different because we focus on experience stability (the root cause) rather than symptoms, we implement alongside you (not for you or to you), and we guarantee results. If you don't see improvement, we keep working until you do.",
              },
              {
                question: "How does AI integration work without disrupting our current systems?",
                answer: "We start with workflow audit to identify automation opportunities that create immediate relief without adding complexity. Then we implement AI tools gradually, with full staff training and adoption support. Our approach: AI should reduce emotional labor and administrative burden, not replace people or add more technology headaches.",
              },
              {
                question: "What's the investment, and what's the ROI?",
                answer: "Investment ranges from $97/month (DIY) to $15,000/month (full done-for-you transformation), depending on your pathway. Average ROI: 2-3x return through improved patient retention, reduced staff turnover costs, operational efficiency gains, and revenue recovery. Most practices recapture their investment within 6-9 months.",
              },
              {
                question: "Do you work with hospital-employed physicians?",
                answer: "We primarily serve independent medical practices where leadership has authority to implement operational changes. Hospital-employed physicians face different constraints and typically need different strategies. However, if you're a physician leader within a hospital system with decision-making authority, contact us to discuss your specific situation.",
              },
              {
                question: "What geographic areas do you serve?",
                answer: "PXC is based in Florida (Bradenton/Manatee County and Polk County) but serves independent medical practices nationwide through virtual implementation. We can also provide on-site services for Florida-based practices when needed.",
              },
              {
                question: "Is your approach HIPAA-compliant?",
                answer: "Absolutely. All PXC systems, tools, and processes are designed with HIPAA compliance as a foundational requirement. We use secure, healthcare-grade platforms and follow strict privacy protocols in all practice assessments and implementations.",
              },
            ].map((item, i) => (
              <Card 
                key={i} 
                className={`cursor-pointer transition-all duration-200 ${openFaq === i ? 'border-[#FB0000]' : 'border-gray-200'}`}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-black">{item.question}</CardTitle>
                    {openFaq === i ? (
                      <ChevronUp className="h-5 w-5 text-[#FB0000] flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                    )}
                  </div>
                </CardHeader>
                {openFaq === i && (
                  <CardContent>
                    <p className="text-gray-600">{item.answer}</p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-black" id="book-session">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
            Fall Back in Love With <span className="text-[#FB0000]">Practicing Medicine</span>
          </h2>
          <p className="text-lg text-[#AEA1EA] mb-4">
            You didn't go into medicine to feel trapped. You became a physician to heal, help, and make a difference.
          </p>
          
          <p className="text-xl font-bold text-white mb-6">You deserve a practice that:</p>
          
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8">
            {[
              "Grows organically through raving fan referrals",
              "Operates smoothly with engaged staff you trust",
              "Generates financial prosperity that enables the lifestyle you want",
              "Gives you joy and purpose in serving patients you love",
              "Creates a legacy you're proud of",
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-2 text-left">
                <CheckCircle2 className="h-5 w-5 text-[#47d8ff] flex-shrink-0" />
                <span className="text-white">{item}</span>
              </div>
            ))}
          </div>

          <p className="text-xl font-bold text-[#47d8ff] mb-8">
            That practice is possible.<br/>
            The Unified PX System™ is how you build it.
          </p>
          
          <Card className="bg-white/5 border-white/10 mb-8">
            <CardContent className="pt-6">
              <h3 className="text-xl font-bold text-white mb-4">Your Next Step: The Puzzle Pyramid Strategy Session</h3>
              <p className="text-[#AEA1EA] mb-4">
                Stop struggling alone. Stop implementing tactics without a system. Stop feeling trapped in the practice you built.
              </p>
              
              <p className="font-bold text-white mb-4">In 45 minutes, we'll show you:</p>
              <div className="grid sm:grid-cols-2 gap-3 mb-6">
                {[
                  "Where your practice is leaking time, money, and energy",
                  "The #1 bottleneck holding back your growth",
                  "Quick wins you can implement this week",
                  "Whether The Unified PX System™ is right for your practice",
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-[#47d8ff] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-white">{item}</span>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-5 gap-2 mb-6">
                {[
                  "Completely free",
                  "Zero obligation",
                  "Tailored to your specific practice",
                  "Led by experienced PXC consultants",
                  "Limited to serious practice owners/leaders only",
                ].map((item, i) => (
                  <div key={i} className="flex items-center space-x-1 justify-center">
                    <CheckCircle2 className="h-3 w-3 text-[#FB0000]" />
                    <span className="text-xs text-[#AEA1EA]">{item}</span>
                  </div>
                ))}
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

          <p className="mt-4 text-sm text-[#FB0000] flex items-center justify-center gap-1">
            <AlertTriangle className="h-4 w-4" />
            Limited spots available each month. We only accept practices we know we can help.
          </p>

          <div className="mt-12 pt-8 border-t border-white/10">
            <p className="text-xl font-bold text-white mb-2">Excellence isn't optional anymore. It's expected.</p>
            <p className="text-[#AEA1EA] mb-4">
              Your potential clients are searching for exactly what you offer — let's make sure they find you first, trust you most, and choose you over the competition.
            </p>
            <p className="text-[#47d8ff] font-semibold">Don't let another quarter slip by.</p>
          </div>

          <p className="mt-8 text-sm text-gray-500">
            Questions? Call us at <a href="tel:+19412974070" className="text-[#47d8ff] font-medium hover:underline">(941) 297-4070</a> or email <a href="mailto:impact@patientexperienceconsulting.com" className="text-[#47d8ff] font-medium hover:underline">impact@patientexperienceconsulting.com</a>
          </p>
        </div>
      </section>
    </div>
  );
}

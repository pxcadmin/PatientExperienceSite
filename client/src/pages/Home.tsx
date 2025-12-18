import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, CheckCircle2, Users, TrendingUp, Clock, Star, Zap, BookOpen, Shield, Heart, Target, Sparkles, X, Check } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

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
  return (
    <div className="flex flex-col">
      {/* Hero Section - Dramatic "Layered Vision" Design */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-black">
        {/* Background Geometric Layers */}
        {/* Layer 1: Large Red Gradient Square - Back */}
        <motion.div 
          className="absolute top-[-10%] left-[-15%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-gradient-to-br from-[#FB0000]/50 via-[#FB0000]/20 to-transparent rotate-12"
          initial={{ opacity: 0, scale: 0.8, rotate: 0 }}
          animate={{ opacity: 1, scale: 1, rotate: 12 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        
        {/* Layer 3: Animated Cyan Ring/Glow - Behind Image */}
        <motion.div 
          className="absolute right-[5%] top-[20%] w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full ring-[12px] ring-[#47d8ff]/40 blur-sm"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        />
        
        {/* Layer 4: Secondary Cyan Pulse Ring */}
        <motion.div 
          className="absolute right-[8%] top-[23%] w-[300px] h-[300px] md:w-[440px] md:h-[440px] rounded-full ring-[6px] ring-[#47d8ff]/60"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0.4, 0.8, 0.4], scale: [0.95, 1.05, 0.95] }}
          transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
        />

        {/* Small Accent Squares */}
        <motion.div 
          className="absolute bottom-[20%] left-[20%] w-16 h-16 bg-[#FB0000]/30 rotate-45"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        />
        <motion.div 
          className="absolute top-[30%] right-[35%] w-8 h-8 border-2 border-[#47d8ff]/50 rotate-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        />

        {/* Main Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content - Left Side */}
            <motion.div 
              className="space-y-8 text-center lg:text-left"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            >
              <motion.p 
                className="text-lg text-[#AEA1EA] font-medium uppercase tracking-wider"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                People First. AI Empowered. Results That Sustain.
              </motion.p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-tight">
                From <span className="text-[#FB0000]">Burnout</span> to <span className="text-[#47d8ff]">Breakthrough</span>
              </h1>
              <p className="text-xl sm:text-2xl text-[#AEA1EA] leading-relaxed">
                We guide overwhelmed medical practice owners from chaos and exhaustion to people-first, high-performing practices where <span className="text-white font-semibold">staff stay, patients return, and the business runs without you</span>—restoring revenue, retention, and your sense of purpose.
              </p>
              <p className="text-lg text-white font-medium">
                Stop fighting fires. Start leading again.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center pt-4">
                <Button
                  size="lg"
                  className="text-lg px-8 py-6 h-auto bg-[#FB0000] hover:bg-[#FB0000] text-black border-none transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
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
                  className="text-lg px-8 py-6 h-auto border-[#47d8ff] text-[#47d8ff] hover:bg-[#47d8ff]/10 hover:text-[#47d8ff]"
                  asChild
                  data-testid="button-free-audit"
                >
                  <Link href="/contact">
                    Get Your Free IMPACT Audit
                  </Link>
                </Button>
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
      {/* The Problem Section - with background image and overlay */}
      <section className="py-20 bg-white relative">
        <div className="absolute inset-0 opacity-15">
          <img src={medStaffTable} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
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
              <div key={i} className="flex items-start space-x-3 p-4 rounded-md bg-white/90 border border-gray-200">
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
            <p className="font-semibold text-[#47d8ff]">
              But it doesn't have to stay this way.
            </p>
          </div>
        </div>
      </section>
      {/* Core Transformation - BLACK background with image */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={threeStaffLaughing} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
              The <span className="text-[#47d8ff]">Transformation</span> You Deserve
            </h2>
            <p className="text-lg text-[#AEA1EA] max-w-3xl mx-auto">
              What changes when you implement the Unified PXC System:
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-white/5 border-white/10 hover-elevate">
              <CardHeader>
                <Zap className="h-10 w-10 text-[#FB0000] mb-2" />
                <CardTitle className="text-[#47d8ff]">Operational Efficiency</CardTitle>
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

            <Card className="bg-white/5 border-white/10 hover-elevate">
              <CardHeader>
                <Heart className="h-10 w-10 text-[#FB0000] mb-2" />
                <CardTitle className="text-[#47d8ff]">Cultural Transformation</CardTitle>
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

            <Card className="bg-white/5 border-white/10 hover-elevate">
              <CardHeader>
                <Star className="h-10 w-10 text-[#FB0000] mb-2" />
                <CardTitle className="text-[#47d8ff]">Experience Excellence</CardTitle>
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
                  <div className="text-3xl font-bold mb-1 text-[#47d8ff]">{item.value}</div>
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

          {/* Unified PXC System Image */}
          <div className="mb-16 flex justify-center">
            <img 
              src={unifiedPxcSystem} 
              alt="Unified PXC System Touchpoints" 
              className="max-w-full md:max-w-2xl rounded-lg shadow-xl"
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* The IMPACT Framework with image */}
            <Card className="border-2 border-[#FB0000]/30 hover-elevate bg-white overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img src={impactImage} alt="IMPACT Framework" className="w-full h-full object-contain bg-black" />
              </div>
              <CardHeader className="text-center">
                <Target className="h-10 w-10 mx-auto mb-2 text-[#FB0000]" />
                <CardTitle className="text-black">The IMPACT Framework</CardTitle>
                <CardDescription className="text-gray-600">AI-Enhanced Healthcare Excellence</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {[
                    { letter: "I", text: "Identify & Integrate" },
                    { letter: "M", text: "Mobilize Leadership" },
                    { letter: "P", text: "Personalize Experience" },
                    { letter: "A", text: "Automate Workflows" },
                    { letter: "C", text: "Cultivate Culture" },
                    { letter: "T", text: "Transform Results" },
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
            <Card className="border-2 border-[#0075C4]/30 hover-elevate bg-white overflow-hidden">
              <div className="h-48 overflow-hidden bg-black">
                <img src={puzzlePyramidImage} alt="Puzzle Pyramid" className="w-full h-full object-contain" />
              </div>
              <CardHeader className="text-center">
                <Sparkles className="h-10 w-10 mx-auto mb-2 text-[#0075C4]" />
                <CardTitle className="text-black">The Puzzle Pyramid</CardTitle>
                <CardDescription className="text-gray-600">Engage. Educate. Excel.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {[
                    { phase: "ENGAGE", desc: "Build Trust & Activate", details: "Assessment, stakeholder alignment, vision casting, team mobilization" },
                    { phase: "EDUCATE", desc: "Grow Knowledge & Skills", details: "Knowledge transfer, skill development, cultural indoctrination, system mastery" },
                    { phase: "EXCEL", desc: "Optimize & Elevate", details: "Performance optimization, results measurement, continuous improvement" },
                  ].map((item, i) => (
                    <li key={i} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="font-bold text-[#0075C4] text-sm">{item.phase}</div>
                      <div className="font-semibold text-black text-sm">{item.desc}</div>
                      <div className="text-xs text-gray-600 mt-1">{item.details}</div>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* From Patients to Profits */}
            <Card className="border-2 border-[#AEA1EA]/50 hover-elevate bg-white overflow-hidden">
              <div className="h-48 overflow-hidden bg-[#B2EBF9]">
                <img src={patientsTosProfitsImage} alt="From Patients to Profits" className="w-full h-full object-contain" />
              </div>
              <CardHeader className="text-center">
                <BookOpen className="h-10 w-10 mx-auto mb-2 text-[#7B68EE]" />
                <CardTitle className="text-black">From Patients to Profits</CardTitle>
                <CardDescription className="text-gray-600">16-Week Transformation Roadmap</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    { icon: Users, text: "Loyal staff who stay and grow with you" },
                    { icon: Heart, text: "Raving patients who refer others" },
                    { icon: TrendingUp, text: "Increased profits without more hours" },
                    { icon: Clock, text: "Work-life balance that's actually real" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-center space-x-3 p-2 bg-gray-50 rounded-lg border border-gray-200">
                      <item.icon className="h-5 w-5 text-[#7B68EE] flex-shrink-0" />
                      <span className="text-sm text-gray-700">{item.text}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 p-3 bg-[#AEA1EA]/10 rounded-lg border border-[#AEA1EA]/30">
                  <p className="text-xs text-center text-gray-700">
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
      {/* Ideal Client Section - BLACK background */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={adminAndMa} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
              Is This <span className="text-[#47d8ff]">Right For You</span>?
            </h2>
            <p className="text-lg text-[#AEA1EA] max-w-3xl mx-auto">
              We work best with practice owners who are ready to commit to real transformation—not quick fixes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Right Fit */}
            <Card className="bg-white/5 border-[#47d8ff]/30 border-2">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-[#47d8ff]/20 flex items-center justify-center">
                    <Check className="h-6 w-6 text-[#47d8ff]" />
                  </div>
                  <CardTitle className="text-[#47d8ff]">You're a Perfect Fit If...</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  "You're a committed decision-maker (owner or provider-owner) willing to do whatever it takes to restore your practice",
                  "You're open to AI, automation, and cultural overhaul to build a people-first, efficient environment",
                  "You're willing to trust the process and not micromanage every step",
                  "You can receive feedback without defensiveness, seeing it as part of growth",
                  "You understand that real change takes time and are patient with the process",
                  "You see us as an expert and strategic partner, not just a vendor",
                  "You want a self-sustaining practice so you can focus on care, not chaos",
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-[#47d8ff] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-white">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Not a Fit */}
            <Card className="bg-white/5 border-[#FB0000]/30 border-2">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-[#FB0000]/20 flex items-center justify-center">
                    <X className="h-6 w-6 text-[#FB0000]" />
                  </div>
                  <CardTitle className="text-[#FB0000]">We're Not the Right Fit If...</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  "You resist change, cling to outdated systems, or see staff as disposable",
                  "You're a micromanager who won't release control or second-guesses every move",
                  "You're looking for a quick fix without investing time, trust, or resources",
                  "You're only interested in 'patching holes' rather than rebuilding the foundation",
                  "You expect overnight results without commitment to the process",
                  "You're not ready to take an honest look at what's broken",
                  "You want someone to blame rather than a partner to grow with",
                ].map((item, i) => (
                  <div key={i} className="flex items-start space-x-3">
                    <X className="h-5 w-5 text-[#FB0000] flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-[#AEA1EA]">{item}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      {/* Why PXC vs Competition - WHITE background */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-black">
              Why <span className="text-[#FB0000]">PXC</span> Stands Apart
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Most consultants hand you a binder and disappear. We roll up our sleeves 
            and build alongside you.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="text-left p-4 border border-gray-200 font-semibold text-[#000000] bg-[#5cd4ff66]">What You Get</th>
                  <th className="text-center p-4 bg-[#AEA1EA]/20 border border-gray-200 font-bold text-[#000000]">PXC</th>
                  <th className="text-center p-4 border border-gray-200 font-semibold bg-[#ff00007a] text-[#000000]">Traditional Consultants</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { feature: "20+ Years of Hands-On Healthcare Experience", pxc: true, other: false },
                  { feature: "Proprietary AI-Integrated Frameworks", pxc: true, other: false },
                  { feature: "Hands-On Implementation (Not Just Advice)", pxc: true, other: false },
                  { feature: "People-First Cultural Transformation", pxc: true, other: false },
                  { feature: "Ongoing Support & Community Access", pxc: true, other: false },
                  { feature: "Custom GPT Tools for Your Practice", pxc: true, other: false },
                  { feature: "ROI-Focused Results Measurement", pxc: true, other: true },
                  { feature: "Staff & Leadership Development Programs", pxc: true, other: true },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="p-4 border border-gray-200 text-gray-700">{row.feature}</td>
                    <td className="p-4 border border-gray-200 text-center">
                      <Check className="h-6 w-6 text-[#AEA1EA] mx-auto" />
                    </td>
                    <td className="p-4 border border-gray-200 text-center">
                      {row.other ? (
                        <Check className="h-6 w-6 text-[#AEA1EA] mx-auto" />
                      ) : (
                        <X className="h-6 w-6 text-[#FB0000] mx-auto" />
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 bg-black rounded-lg p-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-[#47d8ff] mb-2">Binders &
                Reports</div>
                <div className="text-[#AEA1EA]">What others give you</div>
              </div>
              <div className="flex items-center justify-center">
                <ArrowRight className="h-8 w-8 text-[#FB0000]" />
              </div>
              <div>
                <div className="text-3xl font-bold text-[#47d8ff] mt-[5px] mb-[5px] ml-[-37px] mr-[-37px] pl-[0px] pr-[0px]">Transformation Partner</div>
                <div className="text-[#AEA1EA]">What PXC delivers</div>
              </div>
            </div>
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
                  "Amazon Author",
                  "AI Integration Pioneer",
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
      {/* Final CTA Section - WHITE background */}
      <section className="py-20 bg-white border-t border-gray-200" id="book-session">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-black">
            Ready to Go From <span className="text-[#FB0000]">Burnout</span> to <span className="text-[#47d8ff]">Breakthrough</span>?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Stop struggling alone. Stop implementing tactics without a system. It's time to build a practice that runs without you—so you can get back to why you started.
          </p>
          
          <Card className="text-left mb-8 bg-gray-50 border-gray-200">
            <CardContent className="pt-6">
              <p className="font-semibold mb-4 text-black">In your free Puzzle Pyramid Strategy Session, we'll show you:</p>
              <ul className="space-y-3 mb-6">
                {[
                  "Where your practice is leaking time, money, and energy",
                  "The #1 bottleneck holding back your growth and causing burnout",
                  "Quick wins you can implement this week for immediate relief",
                  "Which PXC solution is the right fit for your practice stage",
                ].map((item, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-[#FB0000] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              
              <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                <div className="space-y-2">
                  <p className="font-semibold text-black">This session is:</p>
                  <ul className="space-y-1 text-sm">
                    {[
                      "Completely free—no strings attached",
                      "Zero obligation or pressure",
                      "Tailored to your specific practice challenges",
                      "Led by experienced PXC consultants",
                    ].map((item, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <CheckCircle2 className="h-4 w-4 text-[#FB0000]" />
                        <span className="text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-center">
                  <div className="border border-[#FB0000]/30 rounded-lg p-4 text-center bg-[#fb000030]">
                    <Shield className="h-8 w-8 mx-auto mb-2 text-[#FB0000]" />
                    <p className="text-sm font-semibold text-black">For Committed Practice Owners</p>
                    <p className="text-xs text-gray-600">Ready to invest in real transformation</p>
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

          <p className="mt-6 text-sm text-gray-500">
            Questions? Call us at <a href="tel:+19412974070" className="text-[#0075C4] font-medium hover:underline">(941) 297-4070</a> or email <a href="mailto:impact@patientexperienceconsulting.com" className="text-[#0075C4] font-medium hover:underline">impact@patientexperienceconsulting.com</a>
          </p>
        </div>
      </section>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2, ArrowRight, Star, Check, X, ChevronDown, ChevronUp,
  Shield, Award, Brain, Users, Target, Zap, Clock, TrendingUp,
  BookOpen, Cpu, MessageSquare, BarChart3, Flame, Heart, RefreshCw,
  Lock, Phone, Mail, Play, Calendar
} from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useState } from "react";

import jenniferHeadshot from "@assets/red_blazer_1765984670936.png";
import stageSpeechImage from "@assets/giving_a_live_speech_with_logo_in_background_1775065364094.png";
import threeStaffLaughing from "@assets/THREE_MED_STAFF_LAUGHNING_1765985348106.jpg";
import twoFemaleDocs from "@assets/TWO_FEMALE_DOCS_AT_TABLE_SMILING_AND_WORKING_1775066184335.jpg";
import unifiedPxcSystem from "@assets/unified_px_system_1765984964786.png";

const pricingFaq = [
  {
    q: "What's included in the free Puzzle Pyramid Strategy Session?",
    a: "Your 45-minute Strategy Session is a genuine working session — not a sales call. You'll receive a crystal-clear picture of where your practice is leaking time, money, and energy; your top 3 quick wins you can implement this week; a visual map of your Experience Instability Trap™; and an honest assessment of which PXC pathway is right for you. Valued at $1,200. Yours free."
  },
  {
    q: "How do I know which tier is right for my practice?",
    a: "The free Strategy Session answers this definitively. In 45 minutes, we diagnose exactly where you are and which path produces the fastest ROI for your specific situation. If you want a quick signal: Engage Essentials™ is right if you're a small practice ready to start building on your own with expert guidance. Educate Advantage™ is right if you need real implementation support alongside Jennifer's team. Excel Transformation™ is right if you're ready for full-scale, done-for-you transformation."
  },
  {
    q: "Is the 90-day results commitment real?",
    a: "Absolutely. If you implement our strategies and don't see measurable improvement in at least one of the following — patient satisfaction scores, staff retention, appointment show rates, team communication, or operational efficiency — within 90 days, we continue working with you at no additional cost until you do. Zero ambiguity. Zero escape clauses. We stay embedded until results show up."
  },
  {
    q: "What is the ROI on a typical PXC engagement?",
    a: "Our clients see an average 23% revenue increase within 6 months, 68% recovery of lost revenue in year one, and $50K to $150K in annual savings from reduced staff turnover alone. The Engage Essentials™ tier pays for itself within 2–4 weeks of first implementing the communication protocols. The Excel Transformation™ tier typically delivers 10–15x ROI within 12 months."
  },
  {
    q: "Can we upgrade between tiers mid-engagement?",
    a: "Yes. Every tier is built as a stacking system — Educate Advantage™ includes everything in Engage Essentials™, and Excel Transformation™ includes everything in Educate Advantage™. If your practice grows or your goals accelerate, upgrading is seamless. Credits from your current tier apply toward the upgrade. Nothing is wasted."
  },
  {
    q: "Does PXC work with practices outside of Florida?",
    a: "Yes — PXC serves clients nationwide. Jennifer has worked regularly with practices in North Carolina, Georgia, and across the Southeast, in addition to her primary Florida market. Engage Essentials™ and Educate Advantage™ are fully available virtually for any US-based practice. Excel Transformation™ in-person engagements are available nationwide by arrangement. Contact us to discuss your specific situation and location."
  },
];

export default function Services() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="flex flex-col overflow-x-hidden">

      {/* ===== HERO ===== */}
      <section className="relative min-h-[70vh] bg-black flex items-center overflow-hidden" aria-label="Services Hero">
        <div className="absolute inset-0">
          <img src={twoFemaleDocs} alt="" className="w-full h-full object-cover opacity-20" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/60" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <Badge className="bg-[#FB0000]/15 text-[#FB0000] border border-[#FB0000]/30 text-xs font-bold px-4 py-1.5 mb-6">
              The Complete PXC Offer Stack — Choose Your Path
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Every Practice Deserves a{" "}
              <span className="text-[#FB0000]">Proven System.</span>{" "}
              <span className="text-[#47d8ff]">Yours Starts Here.</span>
            </h1>
            <p className="text-lg text-[#AEA1EA] leading-relaxed mb-8 max-w-2xl">
              Whether you're ready to start building on your own, need hands-on implementation support, or want a full done-for-you transformation — there's a PXC pathway built exactly for where you are and where you want to go.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                className="bg-[#FB0000] hover:bg-[#FB0000] text-white font-black text-base px-8 py-6 cta-bounce"
                style={{ fontFamily: 'Nunito, sans-serif' }}
                asChild
                data-testid="hero-cta-strategy-session"
              >
                <Link href="/contact">
                  Book My Free Strategy Session
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                className="border-[#47d8ff]/40 text-[#47d8ff] bg-[#47d8ff]/5 font-bold text-base px-8 py-6"
                asChild
                data-testid="hero-cta-quiz"
              >
                <a href="#compare">
                  Compare All Tiers
                </a>
              </Button>
            </div>
            <p className="text-white/40 text-xs mt-4">No contracts. No hidden fees. No sales pitch. Limited to serious practice owners.</p>
          </motion.div>
        </div>
      </section>

      {/* ===== FREE ENTRY POINTS ===== */}
      <section className="bg-white py-16 border-b border-black/10" aria-label="Free Entry Points">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#FB0000] text-sm font-bold uppercase tracking-widest mb-3">Start Here — Zero Risk, Maximum Value</p>
            <h2 className="text-3xl sm:text-4xl font-black text-black" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Two Free Ways to Begin Your Transformation
            </h2>
            <p className="text-black/60 mt-3 max-w-2xl mx-auto">Both are free. Both deliver immediate, actionable value. No obligation to continue.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Strategy Session */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="bg-black rounded-2xl p-8 card-glow-lilac h-full flex flex-col border border-[#FB0000]/20">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 bg-[#FB0000]/15 rounded-xl flex items-center justify-center border border-[#FB0000]/25">
                    <Calendar className="h-7 w-7 text-[#FB0000]" />
                  </div>
                  <Badge className="bg-[#FB0000] text-white font-bold text-xs">$1,200 Value — FREE</Badge>
                </div>
                <h3 className="text-2xl font-black text-white mb-2" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  Puzzle Pyramid Strategy Session™
                </h3>
                <p className="text-[#AEA1EA] text-sm mb-6 leading-relaxed">
                  A focused, 45-minute virtual deep dive into your practice's patient experience gaps, team alignment issues, and workflow bottlenecks. Led personally by Jennifer Radu.
                </p>
                <ul className="space-y-3 mb-8 flex-grow">
                  {[
                    "Crystal-clear picture of where your practice is leaking revenue",
                    "Your top 3 quick wins — implementable this week",
                    "Visual map of your Experience Instability Trap™",
                    "Custom next-step plan tailored to your practice",
                    "Honest assessment — we only accept clients we can help",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-[#47d8ff] flex-shrink-0 mt-0.5" />
                      <span className="text-white/80 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="bg-[#FB0000] hover:bg-[#FB0000] text-white font-black w-full cta-bounce"
                  asChild
                  data-testid="free-strategy-session-cta"
                >
                  <Link href="/contact">
                    Book My Free Session →
                  </Link>
                </Button>
                <p className="text-white/30 text-xs text-center mt-3">Limited spots per month. First-come, first-served.</p>
              </div>
            </motion.div>

            {/* AI Readiness Quiz */}
            <motion.div
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="bg-black rounded-2xl p-8 card-glow-lilac h-full flex flex-col border border-[#47d8ff]/20">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 bg-[#47d8ff]/15 rounded-xl flex items-center justify-center border border-[#47d8ff]/25">
                    <Brain className="h-7 w-7 text-[#47d8ff]" />
                  </div>
                  <Badge className="bg-[#47d8ff] text-black font-bold text-xs">Free Instant PDF</Badge>
                </div>
                <h3 className="text-2xl font-black text-white mb-2" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  2-Minute AI Readiness Quiz
                </h3>
                <p className="text-[#AEA1EA] text-sm mb-6 leading-relaxed">
                  Find out exactly where your practice stands on AI adoption, operational efficiency, and patient experience — and get a custom PDF report in 2 minutes.
                </p>
                <ul className="space-y-3 mb-8 flex-grow">
                  {[
                    "Your AI Readiness Score (out of 100)",
                    "Top 3 highest-ROI AI opportunities for your specialty",
                    "Practice Experience Instability Index™ score",
                    "Personalized 90-day priority action checklist",
                    "Benchmarked against 326+ Florida practices",
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-[#47d8ff] flex-shrink-0 mt-0.5" />
                      <span className="text-white/80 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className="bg-[#47d8ff] hover:bg-[#47d8ff] text-black font-black w-full"
                  asChild
                  data-testid="free-quiz-cta"
                >
                  <Link href="/contact">
                    Take the Free Quiz →
                  </Link>
                </Button>
                <p className="text-white/30 text-xs text-center mt-3">Instant results. No email required to see your score.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== TIER OVERVIEW STRIP ===== */}
      <section className="bg-black py-12 border-b border-white/5" aria-label="Tier Overview">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#AEA1EA] text-sm font-bold uppercase tracking-widest mb-6">The Three Transformation Pathways</p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: "Engage Essentials™", tagline: "DIY Foundation", price: "$97–$297/mo", color: "#AEA1EA", emoji: "1" },
              { name: "Educate Advantage™", tagline: "Guided Hybrid — Most Popular", price: "$2,000–$5,000 / 6 mo", color: "#47d8ff", emoji: "2", popular: true },
              { name: "Excel Transformation™", tagline: "Done-For-You Flagship", price: "$5,000–$15,000/mo", color: "#FB0000", emoji: "3" },
            ].map(({ name, tagline, price, color, emoji, popular }) => (
              <a href={`#tier-${emoji}`} key={name}
                className={`flex flex-col items-center p-5 rounded-xl border transition-all duration-300 hover-elevate cursor-pointer no-underline ${popular ? "border-[#47d8ff]/40 bg-[#47d8ff]/5" : "border-white/10 bg-white/3"}`}
                data-testid={`tier-nav-${emoji}`}
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-3 text-black font-black text-sm" style={{ backgroundColor: color }}>
                  {emoji}
                </div>
                <div className="font-black text-white text-sm mb-1" style={{ fontFamily: 'Nunito, sans-serif' }}>{name}</div>
                {popular && <Badge className="bg-[#47d8ff] text-black text-xs mb-2">Most Popular</Badge>}
                <div className="text-white/50 text-xs mb-2">{tagline}</div>
                <div className="font-bold text-sm" style={{ color }}>{price}</div>
              </a>
            ))}
          </div>
          <p className="text-white/40 text-xs mt-6">All tiers include the 90-day measurable results commitment. All tiers stack — each includes everything from the tier below.</p>
        </div>
      </section>

      {/* ===== TIER 1: ENGAGE ESSENTIALS ===== */}
      <section className="py-24 bg-black border-b border-white/5" id="tier-1" aria-label="Tier 1 Engage Essentials">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left: Copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#AEA1EA] text-black rounded-full flex items-center justify-center font-black text-sm">1</div>
                <Badge className="bg-[#AEA1EA]/15 text-[#AEA1EA] border border-[#AEA1EA]/30 text-xs font-bold">DIY Foundation</Badge>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Engage Essentials™
              </h2>
              <p className="text-[#AEA1EA] text-lg font-semibold mb-4">Start Building Today — With Expert Guidance</p>
              <p className="text-white/75 leading-relaxed mb-6">
                You're ready to make real improvements, but you want to move at your own pace with the right frameworks and a community behind you. Engage Essentials™ gives you the same proven tools PXC uses with private clients — packaged for self-directed implementation.
              </p>
              <div className="bg-[#AEA1EA]/8 border border-[#AEA1EA]/20 rounded-xl p-5 mb-8">
                <p className="text-[#AEA1EA] text-xs font-bold uppercase tracking-widest mb-2">Best For</p>
                <p className="text-white/80 text-sm leading-relaxed">
                  Independent or small-group practices ready to start improving patient experience and staff engagement on their own, with proven templates, expert frameworks, and peer community support behind them.
                </p>
              </div>
              <div className="flex items-end gap-3 mb-6">
                <div className="text-4xl font-black text-[#AEA1EA]" style={{ fontFamily: 'Nunito, sans-serif' }}>$97–$297</div>
                <div className="text-white/50 text-sm pb-1">per month</div>
              </div>
              <Button
                className="bg-[#AEA1EA] hover:bg-[#AEA1EA] text-black font-black px-8"
                asChild
                data-testid="tier1-cta-button"
              >
                <Link href="/contact">
                  Apply for Engage Essentials™
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <p className="text-white/40 text-xs mt-3">Monthly. Cancel anytime. Start seeing results within 2–4 weeks.</p>
            </motion.div>

            {/* Right: Deliverables */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <div className="bg-black border border-[#AEA1EA]/20 rounded-2xl p-8 card-glow-lilac">
                <p className="text-[#AEA1EA] text-xs font-bold uppercase tracking-widest mb-5">What's Included</p>
                <div className="space-y-4">
                  {[
                    {
                      icon: BookOpen,
                      title: "Online Master Course",
                      desc: "Patient & Staff Engagement Fundamentals — the same frameworks Jennifer uses in $15K/mo engagements, packaged for DIY implementation."
                    },
                    {
                      icon: MessageSquare,
                      title: "Communication Protocol Templates",
                      desc: "Proven scripts and systems for patient communication, staff handoffs, complaint resolution, and service recovery."
                    },
                    {
                      icon: BarChart3,
                      title: "Patient Feedback System Setup Guide",
                      desc: "Step-by-step playbook for capturing, analyzing, and acting on patient satisfaction data to drive online reviews and retention."
                    },
                    {
                      icon: Users,
                      title: "Staff Recognition Framework",
                      desc: "Structured recognition system proven to increase staff engagement scores by 30%+ within 60 days."
                    },
                    {
                      icon: Heart,
                      title: "Practice Professionals Playground™ Access",
                      desc: "Full community membership — templates, tools, peer networking, and monthly live Q&A with the PXC team."
                    },
                    {
                      icon: Calendar,
                      title: "Monthly Group Q&A with PXC Team",
                      desc: "Monthly live sessions to answer your specific questions, troubleshoot implementation challenges, and share wins."
                    },
                  ].map(({ icon: Icon, title, desc }, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-8 h-8 bg-[#AEA1EA]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#AEA1EA]/20">
                        <Icon className="h-4 w-4 text-[#AEA1EA]" />
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm mb-0.5">{title}</div>
                        <div className="text-white/55 text-xs leading-relaxed">{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ===== TIER 2: EDUCATE ADVANTAGE ===== */}
      <section className="py-24 bg-black border-b border-white/5" id="tier-2" aria-label="Tier 2 Educate Advantage">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Popular badge header */}
          <div className="text-center mb-12">
            <Badge className="bg-[#47d8ff] text-black font-black px-6 py-2 text-sm mb-4">
              ⭐ Most Popular — Best Value for Real Implementation Support
            </Badge>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left: Deliverables first on this tier */}
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="order-2 lg:order-1"
            >
              <div className="bg-black border border-[#47d8ff]/30 rounded-2xl p-8 shadow-[0_0_60px_rgba(71,216,255,0.10)]">
                <p className="text-[#47d8ff] text-xs font-bold uppercase tracking-widest mb-5">Everything in Engage Essentials™, Plus:</p>
                <div className="space-y-4">
                  {[
                    {
                      icon: Users,
                      title: "Bi-Weekly Group Coaching with Jennifer Radu",
                      desc: "Direct access to Jennifer twice a month — live coaching sessions on implementation, leadership challenges, and practice-specific strategy."
                    },
                    {
                      icon: Brain,
                      title: "Leadership Development Training (6 Modules)",
                      desc: "Emotional intelligence, accountability frameworks, decision systems, conflict resolution, and team culture engineering — fully facilitated."
                    },
                    {
                      icon: TrendingUp,
                      title: "Workflow Optimization Audit & Redesign",
                      desc: "A complete analysis of your current workflows with a specific redesign plan targeting your highest-impact bottlenecks first."
                    },
                    {
                      icon: Cpu,
                      title: "Custom AI Tool Recommendations & Setup",
                      desc: "Hands-on evaluation of your tech stack and a prioritized AI integration roadmap with setup assistance for your top 3 opportunities."
                    },
                    {
                      icon: Zap,
                      title: "Staff Training Workshops (Virtual or In-Person)",
                      desc: "Facilitated workshops for your front desk, clinical, and admin teams — covering patient communication, service recovery, and engagement protocols."
                    },
                    {
                      icon: Target,
                      title: "30-Day Implementation Accountability Check-Ins",
                      desc: "Monthly accountability reviews to track progress, troubleshoot blockers, and keep your transformation on schedule."
                    },
                    {
                      icon: BarChart3,
                      title: "KPI Dashboard Setup & Quarterly Performance Reviews",
                      desc: "Custom dashboard tracking the metrics that matter — patient satisfaction, staff retention, revenue recovery, and operational efficiency."
                    },
                  ].map(({ icon: Icon, title, desc }, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-8 h-8 bg-[#47d8ff]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#47d8ff]/20">
                        <Icon className="h-4 w-4 text-[#47d8ff]" />
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm mb-0.5">{title}</div>
                        <div className="text-white/55 text-xs leading-relaxed">{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Right: Copy */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="order-1 lg:order-2"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#47d8ff] text-black rounded-full flex items-center justify-center font-black text-sm">2</div>
                <Badge className="bg-[#47d8ff]/15 text-[#47d8ff] border border-[#47d8ff]/30 text-xs font-bold">Guided Hybrid</Badge>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Educate Advantage™
              </h2>
              <p className="text-[#47d8ff] text-lg font-semibold mb-4">Real Support. Real Results. In 6 Months.</p>
              <p className="text-white/75 leading-relaxed mb-6">
                You've identified the problems. You've tried to fix them internally. Now you need a real implementation partner — someone who builds alongside you, holds you accountable, and ensures the changes actually stick. Educate Advantage™ is where practices turn corners.
              </p>

              {/* Outcome highlights */}
              <div className="space-y-3 mb-8">
                {[
                  { stat: "40–70%", label: "Reduction in staff turnover in 6 months" },
                  { stat: "15+ pts", label: "Average patient satisfaction (NPS) increase" },
                  { stat: "$50K–$150K", label: "Annual savings from reduced turnover alone" },
                ].map(({ stat, label }) => (
                  <div key={label} className="flex items-center gap-4 bg-[#47d8ff]/5 border border-[#47d8ff]/15 rounded-xl p-3">
                    <div className="text-2xl font-black text-[#47d8ff]" style={{ fontFamily: 'Nunito, sans-serif' }}>{stat}</div>
                    <div className="text-white/70 text-sm">{label}</div>
                  </div>
                ))}
              </div>

              <div className="bg-[#47d8ff]/8 border border-[#47d8ff]/20 rounded-xl p-5 mb-8">
                <p className="text-[#47d8ff] text-xs font-bold uppercase tracking-widest mb-2">Best For</p>
                <p className="text-white/80 text-sm leading-relaxed">
                  Practices ready for real operational and cultural transformation with hands-on implementation support from Jennifer Radu and the PXC team. Ideal for practices with 2–25+ providers.
                </p>
              </div>

              <div className="flex items-end gap-3 mb-6">
                <div className="text-4xl font-black text-[#47d8ff]" style={{ fontFamily: 'Nunito, sans-serif' }}>$2,000–$5,000</div>
                <div className="text-white/50 text-sm pb-1">per practice / 6-month program</div>
              </div>

              <Button
                className="bg-[#47d8ff] hover:bg-[#47d8ff] text-black font-black px-8"
                asChild
                data-testid="tier2-cta-button"
              >
                <Link href="/contact">
                  Apply for Educate Advantage™
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <p className="text-white/40 text-xs mt-3">6-month program. Includes Strategy Session. Guaranteed measurable results at 90 days.</p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ===== TIER 3: EXCEL TRANSFORMATION ===== */}
      <section className="relative py-24 overflow-hidden border-b border-white/5" id="tier-3" aria-label="Tier 3 Excel Transformation">
        <div className="absolute inset-0">
          <img src={threeStaffLaughing} alt="" className="w-full h-full object-cover opacity-15" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-br from-black via-black/95 to-black/90" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-12">
            <Badge className="bg-[#FB0000] text-white font-black px-6 py-2 text-sm mb-4">
              Flagship — Full Practice Transformation
            </Badge>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left: Copy */}
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#FB0000] text-white rounded-full flex items-center justify-center font-black text-sm">3</div>
                <Badge className="bg-[#FB0000]/15 text-[#FB0000] border border-[#FB0000]/30 text-xs font-bold">Done-For-You</Badge>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Excel Transformation™
              </h2>
              <p className="text-[#FB0000] text-lg font-semibold mb-4">Total Practice Transformation. Done With You. Done For You.</p>
              <p className="text-white/75 leading-relaxed mb-6">
                This is PXC's signature engagement — a 12-month, full-implementation partnership where Jennifer Radu and the PXC team become embedded in your practice. We don't advise and leave. We build, implement, optimize, and sustain until your practice becomes the Patient-Staff Powerhouse™ it was always capable of being.
              </p>

              {/* Transformation outcomes */}
              <div className="bg-[#FB0000]/10 border border-[#FB0000]/30 rounded-xl p-6 mb-8">
                <p className="text-[#FB0000] text-xs font-bold uppercase tracking-widest mb-4">Transformation Outcomes</p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { num: "68%", label: "Avg. revenue recovery year 1" },
                    { num: "23%", label: "Avg. revenue increase in 6 mo" },
                    { num: "10–20h", label: "Per week reclaimed for providers" },
                    { num: "0", label: "Failed implementations — ever" },
                  ].map(({ num, label }) => (
                    <div key={label} className="text-center">
                      <div className="text-2xl font-black text-[#FB0000]" style={{ fontFamily: 'Nunito, sans-serif' }}>{num}</div>
                      <div className="text-white/60 text-xs mt-1">{label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FB0000]/8 border border-[#FB0000]/20 rounded-xl p-5 mb-8">
                <p className="text-[#FB0000] text-xs font-bold uppercase tracking-widest mb-2">Best For</p>
                <p className="text-white/80 text-sm leading-relaxed">
                  Practice owners committed to comprehensive, full-scale transformation and becoming a recognized Patient-Staff Powerhouse™ in their market. Ideal for practices ready to dominate their local healthcare landscape.
                </p>
              </div>

              <div className="flex items-end gap-3 mb-6">
                <div className="text-4xl font-black text-[#FB0000]" style={{ fontFamily: 'Nunito, sans-serif' }}>$5,000–$15,000</div>
                <div className="text-white/50 text-sm pb-1">per month / 12-month partnership</div>
              </div>

              <Button
                className="bg-[#FB0000] hover:bg-[#FB0000] text-white font-black px-8 cta-bounce"
                asChild
                data-testid="tier3-cta-button"
              >
                <Link href="/contact">
                  Apply for Excel Transformation™
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <p className="text-white/40 text-xs mt-3">Application required. Strategy Session included. 90-day results commitment guaranteed.</p>
            </motion.div>

            {/* Right: Deliverables */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <div className="bg-black border border-[#FB0000]/20 rounded-2xl p-8 shadow-[0_0_60px_rgba(251,0,0,0.10)]">
                <p className="text-[#FB0000] text-xs font-bold uppercase tracking-widest mb-5">Everything in Educate Advantage™, Plus:</p>
                <div className="space-y-4">
                  {[
                    {
                      icon: Users,
                      title: "Full 6–12 Month Done-For-You Implementation",
                      desc: "PXC team embedded in your practice. Every system built. Every workflow redesigned. Every staff member trained. We don't leave until results are locked in."
                    },
                    {
                      icon: Cpu,
                      title: "Custom AI Workflow Development & Integration",
                      desc: "Proprietary AI tools built specifically for your practice's specialty, patient population, and operational needs — not generic off-the-shelf solutions."
                    },
                    {
                      icon: Target,
                      title: "On-Site Practice Assessment & Optimization",
                      desc: "Jennifer Radu and the PXC team in your practice, walking your workflows, observing your patient journey, and optimizing in real time."
                    },
                    {
                      icon: Award,
                      title: "1:1 Executive Coaching for Practice Owner",
                      desc: "Private, ongoing coaching sessions directly with Jennifer — strategic leadership development, vision clarity, and decision-making frameworks."
                    },
                    {
                      icon: Heart,
                      title: "Complete Culture Transformation Program",
                      desc: "Full organizational culture redesign — values clarification, recognition systems, communication infrastructure, conflict resolution, and psychological safety frameworks."
                    },
                    {
                      icon: TrendingUp,
                      title: "Advanced Patient Experience & Reputation Systems",
                      desc: "Full patient experience system implementation — from first contact through post-visit follow-up — plus AI-powered reputation management and referral generation."
                    },
                    {
                      icon: Zap,
                      title: "Priority Support & Quarterly Strategy Sessions",
                      desc: "Direct access to Jennifer and the senior PXC team. Quarterly deep-dive strategy reviews to optimize, scale, and compound your results."
                    },
                  ].map(({ icon: Icon, title, desc }, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-8 h-8 bg-[#FB0000]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 border border-[#FB0000]/20">
                        <Icon className="h-4 w-4 text-[#FB0000]" />
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm mb-0.5">{title}</div>
                        <div className="text-white/55 text-xs leading-relaxed">{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ===== P3 COMMUNITY ADD-ON ===== */}
      <section className="py-20 bg-white border-b border-black/10" aria-label="Practice Professionals Playground">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-black rounded-3xl p-10 md:p-14 card-glow-lilac border border-[#AEA1EA]/20">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <Badge className="bg-[#AEA1EA]/20 text-[#AEA1EA] border border-[#AEA1EA]/30 text-xs font-bold mb-4">
                  Community Add-On — Available to All Clients
                </Badge>
                <h2 className="text-3xl font-black text-white mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
                  Practice Professionals Playground™{" "}
                  <span className="text-[#AEA1EA]">(P3)</span>
                </h2>
                <p className="text-white/70 leading-relaxed mb-6">
                  The PXC community designed for practice leaders who want to sustain their results, stay ahead of AI developments, and connect with peers who understand the healthcare trenches. After completing any transformation tier, P3 keeps your gains compounding.
                </p>
                <div className="flex items-end gap-3 mb-6">
                  <div className="text-3xl font-black text-[#AEA1EA]" style={{ fontFamily: 'Nunito, sans-serif' }}>$197/mo</div>
                  <div className="text-white/40 text-sm pb-1">or $1,997/yr (save 2 months)</div>
                </div>
                <Button
                  className="bg-[#AEA1EA] hover:bg-[#AEA1EA] text-black font-black"
                  asChild
                  data-testid="p3-cta-button"
                >
                  <Link href="/contact">
                    Join the Playground →
                  </Link>
                </Button>
              </div>
              <div>
                <p className="text-[#AEA1EA] text-xs font-bold uppercase tracking-widest mb-4">P3 Membership Includes</p>
                <div className="space-y-3">
                  {[
                    "Monthly Mastercourse and new training modules",
                    "Templates, tools, and AI automation updates",
                    "Group coaching calls and live Q&A with Jennifer",
                    "Peer networking with 200+ trained healthcare professionals",
                    "Early access to new PXC frameworks and AI tools",
                    "Annual Practice Excellence Summit — in-person invitation",
                    "Practice Professionals Private Community (forum + Slack)",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-4 w-4 text-[#AEA1EA] flex-shrink-0 mt-0.5" />
                      <span className="text-white/75 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== COMPARISON TABLE ===== */}
      <section className="py-24 bg-black" id="compare" aria-label="Tier Comparison">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-[#AEA1EA] text-sm font-bold uppercase tracking-widest mb-4">Side-By-Side Comparison</p>
            <h2 className="text-3xl sm:text-4xl font-black text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
              What's Included in Each Tier
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10" data-testid="tier-comparison-table">
            <table className="w-full min-w-[700px] text-sm">
              <thead>
                <tr className="bg-black border-b border-white/10">
                  <th className="text-left p-4 text-[#AEA1EA] font-bold w-[35%]">What You Get</th>
                  <th className="text-center p-4 text-[#AEA1EA] font-bold">
                    Engage<br /><span className="text-xs font-normal text-white/40">$97–$297/mo</span>
                  </th>
                  <th className="text-center p-4 font-bold bg-[#47d8ff]/5 border-x border-[#47d8ff]/20">
                    <span className="text-[#47d8ff]">Educate</span><br />
                    <span className="text-xs font-normal text-white/40">$2K–$5K / 6mo</span>
                  </th>
                  <th className="text-center p-4 text-[#FB0000] font-bold">
                    Excel<br /><span className="text-xs font-normal text-white/40">$5K–$15K/mo</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Online Master Course", true, true, true],
                  ["Communication Protocol Templates", true, true, true],
                  ["Staff Recognition Framework", true, true, true],
                  ["P3 Community Access", true, true, true],
                  ["Monthly Group Q&A", true, true, true],
                  ["90-Day Results Commitment", true, true, true],
                  ["Bi-Weekly Coaching with Jennifer", false, true, true],
                  ["Leadership Development (6 Modules)", false, true, true],
                  ["Workflow Optimization Audit & Redesign", false, true, true],
                  ["Custom AI Tool Recommendations & Setup", false, true, true],
                  ["Staff Training Workshops", false, true, true],
                  ["30-Day Accountability Check-Ins", false, true, true],
                  ["KPI Dashboard + Quarterly Reviews", false, true, true],
                  ["Full Done-For-You Implementation", false, false, true],
                  ["Custom AI Workflow Development", false, false, true],
                  ["On-Site Practice Assessment", false, false, true],
                  ["1:1 Executive Coaching with Jennifer", false, false, true],
                  ["Complete Culture Transformation Program", false, false, true],
                  ["Advanced Reputation Management Systems", false, false, true],
                  ["Priority Access + Quarterly Strategy Sessions", false, false, true],
                ].map(([feature, engage, educate, excel], i) => (
                  <tr key={i} className={`border-b border-white/5 ${i % 2 === 0 ? "bg-black/50" : "bg-white/2"}`}>
                    <td className="p-4 text-white/80 text-sm font-medium">{feature}</td>
                    <td className="p-4 text-center">
                      {engage ? <Check className="h-4 w-4 text-[#AEA1EA] mx-auto" /> : <X className="h-4 w-4 text-white/20 mx-auto" />}
                    </td>
                    <td className="p-4 text-center bg-[#47d8ff]/3 border-x border-[#47d8ff]/10">
                      {educate ? <Check className="h-4 w-4 text-[#47d8ff] mx-auto" /> : <X className="h-4 w-4 text-white/20 mx-auto" />}
                    </td>
                    <td className="p-4 text-center">
                      {excel ? <Check className="h-4 w-4 text-[#FB0000] mx-auto" /> : <X className="h-4 w-4 text-white/20 mx-auto" />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="text-center mt-10">
            <p className="text-white/50 text-sm mb-6">Not sure which tier is right? The free Strategy Session answers this definitively.</p>
            <Button
              className="bg-[#FB0000] hover:bg-[#FB0000] text-white font-black px-10 cta-bounce"
              asChild
              data-testid="compare-cta-button"
            >
              <Link href="/contact">
                Book My Free Strategy Session
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* ===== JENNIFER GUARANTEE SECTION ===== */}
      <section className="py-20 bg-white" aria-label="Jennifer Guarantee">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src={stageSpeechImage}
                alt="Jennifer Radu — Founder, Patient eXperience Consulting"
                className="w-full rounded-2xl object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-sm rounded-xl p-3">
                <p className="text-white text-xs font-semibold text-center">Jennifer Radu, CPPM · Founder & CEO · Patient eXperience Consulting</p>
              </div>
            </div>
            <div>
              <Badge className="bg-[#FB0000]/15 text-[#FB0000] border border-[#FB0000]/30 text-xs font-bold mb-4">The Commitment</Badge>
              <h2 className="text-3xl font-black text-black mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
                Measurable Results Starting at 90 Days —{" "}
                <span className="text-[#FB0000]">Or We Keep Working for Free.</span>
              </h2>
              <p className="text-black/70 leading-relaxed mb-6">
                "I built every tier of PXC around one non-negotiable: results that are real, measurable, and sustainable. If you implement our strategies and don't see measurable improvement in patient satisfaction, staff retention, appointment show rates, team communication, or operational efficiency within 90 days — we keep working with you at no additional cost until you do.
              </p>
              <p className="text-black/70 leading-relaxed mb-6">
                We don't give you a report and wave goodbye. We stay embedded in your practice until results show up. That's a commitment you won't find anywhere else in this space."
              </p>
              <p className="text-[#FB0000] font-black" style={{ fontFamily: 'Nunito, sans-serif' }}>— Jennifer Radu, Founder & CPPM</p>
              <div className="grid grid-cols-2 gap-4 mt-8">
                {[
                  { icon: Shield, text: "90-Day Results Commitment" },
                  { icon: Award, text: "326+ Practices Transformed" },
                  { icon: Target, text: "Zero Failed Implementations" },
                  { icon: Star, text: "4.9/5 Client Satisfaction" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 bg-black/5 rounded-xl p-3">
                    <Icon className="h-4 w-4 text-[#FB0000] flex-shrink-0" />
                    <span className="text-black/80 text-xs font-medium">{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ROI SECTION ===== */}
      <section className="py-20 bg-black border-t border-white/5" aria-label="Return on Investment">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#AEA1EA] text-sm font-bold uppercase tracking-widest mb-4">The Numbers Don't Lie</p>
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
            What PXC Clients Actually See
          </h2>
          <p className="text-white/55 mb-12 max-w-2xl mx-auto">These are verified outcomes from real practices using the Unified PXC System™ — not projections, not estimates.</p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {[
              { stat: "23%", label: "Average revenue increase within 6 months", source: "PXC Client Data" },
              { stat: "68%", label: "Recovery of lost revenue in year one", source: "PXC Client Data" },
              { stat: "40–70%", label: "Reduction in staff turnover", source: "PXC Client Data" },
              { stat: "15+ pts", label: "Patient satisfaction (NPS) improvement", source: "PXC Client Data" },
              { stat: "10–20h", label: "Per week reclaimed by providers via AI", source: "PXC Client Data" },
              { stat: "43%", label: "Reduction in burnout metrics within 120 days", source: "PXC Client Data" },
              { stat: "326+", label: "Providers supported across Florida & Nationally", source: "PXC Database" },
              { stat: "Zero", label: "Failed implementations in PXC history", source: "PXC Track Record" },
            ].map(({ stat, label, source }) => (
              <div key={label} className="bg-black border border-white/10 rounded-xl p-5 card-glow-lilac text-center">
                <div className="text-3xl font-black text-[#FB0000] mb-2" style={{ fontFamily: 'Nunito, sans-serif' }}>{stat}</div>
                <div className="text-white/70 text-xs leading-relaxed mb-2">{label}</div>
                <div className="text-white/30 text-xs">{source}</div>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto bg-black border border-[#47d8ff]/20 rounded-2xl p-8">
            <p className="text-white/80 text-base leading-relaxed italic mb-4">
              "I was three months away from selling to a management group. Now I'm profitable, my staff stays, and I love my practice again. The ROI in the first year was over 12x what I paid PXC."
            </p>
            <p className="text-[#47d8ff] font-semibold text-sm">— Primary Care Physician, Sarasota, FL · Excel Transformation™ Client</p>
            <div className="flex justify-center gap-1 mt-3">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-[#FB0000] fill-[#FB0000]" />)}
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRICING FAQ ===== */}
      <section className="py-20 bg-black border-t border-white/5" aria-label="Pricing FAQ">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-[#AEA1EA] text-sm font-bold uppercase tracking-widest mb-4">Common Questions</p>
            <h2 className="text-3xl font-black text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Everything You Need to Know About PXC Services
            </h2>
          </div>

          <div className="space-y-3">
            {pricingFaq.map((item, i) => (
              <div key={i} className="bg-black border border-white/10 rounded-xl overflow-hidden card-glow-lilac" data-testid={`services-faq-item-${i}`}>
                <button
                  className="w-full flex items-center justify-between p-5 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  data-testid={`services-faq-toggle-${i}`}
                >
                  <span className="text-white font-semibold text-sm pr-4">{item.q}</span>
                  {openFaq === i
                    ? <ChevronUp className="h-5 w-5 text-[#AEA1EA] flex-shrink-0" />
                    : <ChevronDown className="h-5 w-5 text-[#AEA1EA] flex-shrink-0" />
                  }
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5">
                    <p className="text-white/65 text-sm leading-relaxed">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="py-24 bg-black border-t border-white/5" aria-label="Final CTA">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="border border-[#FB0000]/30 bg-[#FB0000]/5 rounded-3xl p-10 md:p-16">
            <Badge className="bg-[#FB0000]/20 text-[#FB0000] border border-[#FB0000]/30 font-bold mb-6">Limited Spots Available Each Month</Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
              The Only Question Left Is:{" "}
              <span className="text-[#FB0000]">Which Path Will You Choose?</span>
            </h2>
            <p className="text-white/65 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Every transformation starts with a free 45-minute Puzzle Pyramid Strategy Session. You'll leave with a clear roadmap, actionable quick wins, and absolute clarity on which pathway is right for your practice.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                className="bg-[#FB0000] hover:bg-[#FB0000] text-white font-black text-base px-10 py-6 cta-bounce"
                style={{ fontFamily: 'Nunito, sans-serif' }}
                asChild
                data-testid="final-services-cta"
              >
                <Link href="/contact">
                  Claim My Free Strategy Session
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                variant="outline"
                className="border-[#47d8ff]/40 text-[#47d8ff] bg-[#47d8ff]/5 font-bold text-base px-8 py-6"
                asChild
                data-testid="final-quiz-cta"
              >
                <Link href="/contact">
                  Take the Free AI Readiness Quiz
                </Link>
              </Button>
            </div>
            <div className="flex flex-wrap justify-center gap-6 mt-10 text-white/40 text-xs">
              <span className="flex items-center gap-1.5"><Shield className="h-3 w-3 text-[#47d8ff]" /> HIPAA-Compliant Systems</span>
              <span className="flex items-center gap-1.5"><Lock className="h-3 w-3 text-[#47d8ff]" /> No Contracts Required</span>
              <span className="flex items-center gap-1.5"><Award className="h-3 w-3 text-[#47d8ff]" /> 20+ Years Clinical Experience</span>
              <span className="flex items-center gap-1.5"><Target className="h-3 w-3 text-[#47d8ff]" /> Zero Failed Implementations</span>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
              <a href="mailto:impact@patientexperienceconsulting.com"
                className="flex items-center gap-2 text-[#AEA1EA] hover:text-white transition-colors"
                data-testid="services-email-link">
                <Mail className="h-4 w-4" />
                impact@patientexperienceconsulting.com
              </a>
              <a href="tel:+19412392309" className="flex items-center gap-2 text-[#AEA1EA] hover:text-white transition-colors" data-testid="services-phone">
                <Phone className="h-4 w-4" />
                (941) 239-2309
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

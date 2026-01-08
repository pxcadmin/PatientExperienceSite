import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSubmissionSchema, type InsertContactSubmission } from "@shared/schema";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<InsertContactSubmission>({
    resolver: zodResolver(insertContactSubmissionSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      practiceName: "",
      message: "",
      inquiryType: "strategy-session",
    },
  });

  const onSubmit = async (data: InsertContactSubmission) => {
    console.log("Form data:", data);
    setIsSubmitted(true);
    form.reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const faqs = [
    {
      question: "Will my team actually get on board?",
      answer: "Our 'Engage' phase starts with staff voices—total buy-in, guaranteed. We've found that when staff feel heard and see that changes are designed with their input, engagement skyrockets. Our process includes specific workshops and communication strategies that build momentum from day one.",
    },
    {
      question: "How long until we see results?",
      answer: "Most clinics report progress in week one—visible transformation and measurable KPIs within a month. Quick wins are built into our strategy to demonstrate value immediately, while the deeper systemic changes compound over 3-6 months.",
    },
    {
      question: "Is this just more theory?",
      answer: "PXC goes beyond the lecture. We partner on implementation, deliver results dashboards, and ensure ongoing support. You'll have actionable templates, AI-powered tools, and hands-on guidance every step of the way. This is about real change, not just ideas.",
    },
    {
      question: "What makes PXC different from other consultants?",
      answer: "We're healthcare insiders with 20+ years of hands-on experience. We combine proven frameworks with cutting-edge AI tools, and we stay with you through implementation. Other consultants hand you reports—we build systems alongside your team.",
    },
    {
      question: "Can you handle specialty-specific complexity?",
      answer: "Yes. Our founder and team have deep specialty experience. Every PXC roadmap is custom—all clinical and operational needs considered. We've worked with family medicine, specialty groups, pediatrics offices, and multi-location medical groups.",
    },
    {
      question: "What's the investment required?",
      answer: "Investment varies based on practice size and scope. During your free Puzzle Pyramid Strategy Session, we'll discuss your specific needs and provide transparent pricing. Our clients typically see ROI within 6-12 months through reduced turnover, increased patient volume, and operational efficiencies.",
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section - BLACK background */}
      <section className="relative py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg text-[#AEA1EA] font-medium uppercase tracking-wider mb-4">
            People First. AI Empowered. Results That Sustain.
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-white">
            From <span className="text-[#FB0000]">Burnout</span> to <span className="text-[#B2EBF9]">Breakthrough</span> Starts Here
          </h1>
          <p className="text-xl text-[#AEA1EA] mb-8 max-w-3xl mx-auto">
            Schedule your free 45-minute Strategy Session and discover exactly where your practice is leaking time, money, and energy—and how to stop the chaos for good.
          </p>
        </div>
      </section>

      {/* Contact Form & Info - WHITE background */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Contact Form - Takes 3 columns */}
            <div className="lg:col-span-3">
              <h2 className="text-3xl font-bold mb-6 text-black">Send Us a Detailed Inquiry</h2>
              <Card className="border-gray-200">
                <CardHeader>
                  <CardTitle className="text-black">Get in Touch</CardTitle>
                  <CardDescription className="text-gray-600">
                    Fill out the form below and we'll respond within 24 hours
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-black">Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Dr. Jane Smith" {...field} data-testid="input-name" className="w-full border-gray-300" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-black">Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="jane@example.com" {...field} data-testid="input-email" className="w-full border-gray-300" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-black">Phone Number (Optional)</FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="(555) 123-4567" {...field} data-testid="input-phone" className="w-full border-gray-300" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="practiceName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-black">Practice Name (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="Smith Family Medicine" {...field} data-testid="input-practice" className="w-full border-gray-300" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="inquiryType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-black">Inquiry Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-inquiry-type" className="w-full border-gray-300">
                                  <SelectValue placeholder="Select inquiry type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="strategy-session">Book Strategy Session</SelectItem>
                                <SelectItem value="general">General Question</SelectItem>
                                <SelectItem value="shop">Puzzle Shop Inquiry</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-black">Message</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Tell us about your practice and what challenges you're facing..."
                                className="w-full min-h-32 border-gray-300"
                                {...field}
                                data-testid="input-message"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {isSubmitted && (
                        <div className="bg-[#FB0000]/10 border border-[#FB0000]/30 rounded-lg p-4 text-center">
                          <p className="text-[#FB0000] font-semibold">
                            Thank you! We'll be in touch within 24 hours.
                          </p>
                        </div>
                      )}

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full bg-[#FB0000] hover:bg-[#FB0000] text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
                        disabled={form.formState.isSubmitting}
                        data-testid="button-submit-contact"
                      >
                        <Send className="mr-2 h-5 w-5" />
                        Send Message
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info & Additional Details - Takes 2 columns */}
            <div className="lg:col-span-2 flex flex-col justify-center space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-black">Contact Information</h3>
                <div className="space-y-4">
                  <Card className="hover-elevate border-gray-200">
                    <CardContent className="flex items-start space-x-4 pt-6">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#FB0000]/10 flex items-center justify-center">
                        <Mail className="h-6 w-6 text-[#FB0000]" />
                      </div>
                      <div>
                        <div className="font-semibold mb-1 text-[#AEA1EA]">Email</div>
                        <a
                          href="mailto:impact@patientexperienceconsulting.com"
                          className="text-gray-600 hover:text-[#FB0000] transition-colors"
                        >
                          impact@patientexperienceconsulting.com
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-elevate border-gray-200">
                    <CardContent className="flex items-start space-x-4 pt-6">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#FB0000]/10 flex items-center justify-center">
                        <Phone className="h-6 w-6 text-[#FB0000]" />
                      </div>
                      <div>
                        <div className="font-semibold mb-1 text-[#AEA1EA]">Phone</div>
                        <a
                          href="tel:+19412974070"
                          className="text-gray-600 hover:text-[#FB0000] transition-colors"
                        >
                          (941) 297-4070
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-elevate border-gray-200">
                    <CardContent className="flex items-start space-x-4 pt-6">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#FB0000]/10 flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-[#FB0000]" />
                      </div>
                      <div>
                        <div className="font-semibold mb-1 text-[#AEA1EA]">Service Area</div>
                        <p className="text-gray-600">
                          Serving all of Central & Southern Florida
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-[#AEA1EA]/10 border-[#AEA1EA]/30">
                <CardHeader>
                  <CardTitle className="text-black">What Happens Next?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#AEA1EA] flex items-center justify-center text-[#47d8ff] font-bold text-sm">
                      1
                    </div>
                    <p className="text-sm text-[#AEA1EA] pt-1">
                      We'll review your submission and reach out within 24 hours
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#AEA1EA] flex items-center justify-center text-[#47d8ff] font-bold text-sm">
                      2
                    </div>
                    <p className="text-sm text-[#AEA1EA] pt-1">
                      We'll schedule your complimentary 45-minute Puzzle Pyramid Strategy Session
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#AEA1EA] flex items-center justify-center text-[#47d8ff] font-bold text-sm">
                      3
                    </div>
                    <p className="text-sm text-[#AEA1EA] pt-1">
                      You'll walk away with a clear roadmap and actionable quick wins
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Common Questions - BLACK background */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-white">
            Common <span className="text-[#B2EBF9]">Questions</span>
          </h2>
          
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-white/10 rounded-lg px-6 bg-white/5 data-[state=open]:bg-white/10">
                <AccordionTrigger className="text-left hover:no-underline text-white" data-testid={`accordion-faq-${i}`}>
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-[#AEA1EA]">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
    // Form submission will be connected to backend in Task 3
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
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-background via-background to-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Let's Build Your Dream <span className="text-primary">Practice</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Schedule your free 45-minute Puzzle Pyramid Strategy Session and discover exactly where your practice is leaking time, money, and energy.
          </p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-6">Send Us a Detailed Inquiry</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Get in Touch</CardTitle>
                  <CardDescription>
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
                            <FormLabel>Full Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Dr. Jane Smith" {...field} data-testid="input-name" />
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
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="jane@example.com" {...field} data-testid="input-email" />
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
                            <FormLabel>Phone Number (Optional)</FormLabel>
                            <FormControl>
                              <Input type="tel" placeholder="(555) 123-4567" {...field} data-testid="input-phone" />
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
                            <FormLabel>Practice Name (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="Smith Family Medicine" {...field} data-testid="input-practice" />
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
                            <FormLabel>Inquiry Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-inquiry-type">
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
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Tell us about your practice and what challenges you're facing..."
                                className="min-h-32"
                                {...field}
                                data-testid="input-message"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      {isSubmitted && (
                        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 text-center">
                          <p className="text-primary font-semibold">
                            Thank you! We'll be in touch within 24 hours.
                          </p>
                        </div>
                      )}

                      <Button
                        type="submit"
                        size="lg"
                        className="w-full"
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

            {/* Contact Info & Additional Details */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-4">
                  <Card className="hover-elevate">
                    <CardContent className="flex items-start space-x-4 pt-6">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold mb-1">Email</div>
                        <a
                          href="mailto:info@patientexperienceconsulting.com"
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          info@patientexperienceconsulting.com
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-elevate">
                    <CardContent className="flex items-start space-x-4 pt-6">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold mb-1">Phone</div>
                        <a
                          href="tel:+1234567890"
                          className="text-muted-foreground hover:text-foreground transition-colors"
                        >
                          (123) 456-7890
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="hover-elevate">
                    <CardContent className="flex items-start space-x-4 pt-6">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold mb-1">Service Area</div>
                        <p className="text-muted-foreground">
                          Serving all of Central & Southern Florida
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Card className="bg-accent/5 border-accent/20">
                <CardHeader>
                  <CardTitle>What Happens Next?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-sm">
                      1
                    </div>
                    <p className="text-sm text-muted-foreground pt-1">
                      We'll review your submission and reach out within 24 hours
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-sm">
                      2
                    </div>
                    <p className="text-sm text-muted-foreground pt-1">
                      We'll schedule your complimentary 45-minute Puzzle Pyramid Strategy Session
                    </p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-bold text-sm">
                      3
                    </div>
                    <p className="text-sm text-muted-foreground pt-1">
                      You'll walk away with a clear roadmap and actionable quick wins
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Common <span className="text-primary">Questions</span>
          </h2>
          
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-border rounded-lg px-6 data-[state=open]:bg-muted/50">
                <AccordionTrigger className="text-left hover:no-underline" data-testid={`accordion-faq-${i}`}>
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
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

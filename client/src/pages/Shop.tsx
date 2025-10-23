import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star, Check } from "lucide-react";

// Sample products for display
const sampleProducts = [
  {
    id: "1",
    title: "From Patients to Profits Master Course",
    slug: "master-course",
    description: "A comprehensive 16-week roadmap proven and polished over years, providing industry best standards and proprietary frameworks to accelerate desired results.",
    price: 199700, // $1,997.00 in cents
    category: "course",
    popular: true,
    duration: "16 weeks",
    features: [
      "Weekly live coaching sessions",
      "Complete video training library",
      "Downloadable templates and tools",
      "Access to Practice Professionals Playground™",
      "Lifetime updates",
      "Certificate of completion",
    ],
  },
  {
    id: "2",
    title: "Puzzle Pyramid Strategy Session",
    slug: "strategy-session",
    description: "45-minute virtual deep dive into your practice's bottlenecks and pain points with a personalized roadmap and quick wins.",
    price: 0, // Free
    category: "consultation",
    popular: false,
    duration: "45 minutes",
    features: [
      "Clear roadmap tailored to your practice",
      "Quick wins you can implement immediately",
      "Insight into leaks in time, money, and energy",
      "No risk, no obligation",
    ],
  },
  {
    id: "3",
    title: "Practice Professionals Playground™ Membership",
    slug: "playground-membership",
    description: "Online community for sustainability and continuous improvement with ongoing support, training materials, and peer collaboration.",
    price: 9700, // $97.00/month in cents
    category: "community",
    popular: true,
    duration: "Monthly",
    features: [
      "Monthly group coaching calls",
      "Templates and automation tools",
      "Exclusive mastercourse content",
      "Peer network for collaboration",
      "Priority email support",
      "Innovation updates and new frameworks",
    ],
  },
  {
    id: "4",
    title: "Practice Diagnosis Intensive",
    slug: "diagnosis-intensive",
    description: "Comprehensive practice assessment analyzing patient journey, staff engagement, workflows, technology utilization, and leadership effectiveness.",
    price: 297700, // $2,977.00 in cents
    category: "consultation",
    popular: false,
    duration: "2 weeks",
    features: [
      "Complete practice assessment",
      "Staff engagement survey and analysis",
      "Workflow mapping and bottleneck identification",
      "Technology stack evaluation",
      "Detailed findings report",
      "30-minute results presentation",
    ],
  },
  {
    id: "5",
    title: "IMPACT Framework Implementation",
    slug: "impact-implementation",
    description: "Full implementation of The Unified PX System™ frameworks inside your medical practice with hands-on support.",
    price: 1497700, // $14,977.00 in cents
    category: "consultation",
    popular: true,
    duration: "6 months",
    features: [
      "Puzzle Pyramid deployment (Engage → Educate → Excel)",
      "Complete IMPACT Framework integration",
      "AI-Fueled People Powered PX Cycle activation",
      "Bi-weekly coaching sessions",
      "Custom AI tool development",
      "Ongoing assessment and adjustment",
    ],
  },
  {
    id: "6",
    title: "AI Readiness Assessment",
    slug: "ai-readiness",
    description: "Take our online AI-Readiness Quiz and receive a personalized Practice Transformation PDF Report instantly.",
    price: 0, // Free
    category: "consultation",
    popular: false,
    duration: "15 minutes",
    features: [
      "Personalized PDF report",
      "Quick wins to implement immediately",
      "AI integration opportunities",
      "Practice maturity scorecard",
    ],
  },
];

export default function Shop() {
  const formatPrice = (cents: number) => {
    if (cents === 0) return "Free";
    return `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-background via-background to-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-5xl mb-4">🧩</div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            The <span className="text-primary">Puzzle Shop</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Discover our courses, consulting packages, and community designed to transform your medical practice from burnout to breakthrough.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sampleProducts.map((product) => (
              <Card
                key={product.id}
                className={`hover-elevate flex flex-col ${product.popular ? "border-primary/50 bg-primary/5" : ""}`}
                data-testid={`card-product-${product.id}`}
              >
                {product.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="default" className="flex items-center space-x-1">
                      <Star className="h-3 w-3 fill-current" />
                      <span>Most Popular</span>
                    </Badge>
                  </div>
                )}
                
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline">{product.category}</Badge>
                    <Badge variant="secondary">{product.duration}</Badge>
                  </div>
                  <CardTitle className="text-2xl">{product.title}</CardTitle>
                  <CardDescription className="text-base">{product.description}</CardDescription>
                </CardHeader>
                
                <CardContent className="flex-grow">
                  <div className="space-y-2">
                    {product.features.map((feature, i) => (
                      <div key={i} className="flex items-start space-x-2">
                        <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
                
                <CardFooter className="flex-col space-y-4">
                  <div className="w-full text-center py-4 border-t">
                    <div className="text-3xl font-bold text-primary">
                      {formatPrice(product.price)}
                    </div>
                    {product.price > 0 && product.category === "community" && (
                      <div className="text-sm text-muted-foreground">per month</div>
                    )}
                  </div>
                  <Button
                    size="lg"
                    className="w-full"
                    variant={product.popular ? "default" : "outline"}
                    data-testid={`button-add-cart-${product.id}`}
                  >
                    <ShoppingCart className="mr-2 h-5 w-5" />
                    {product.price === 0 ? "Get Started Free" : "Add to Cart"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-accent/5 border-accent/20">
            <CardHeader className="text-center">
              <div className="text-4xl mb-4">✅</div>
              <CardTitle className="text-2xl">Our Results Guarantee</CardTitle>
              <CardDescription className="text-base">
                Your success is our priority
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <p className="text-center text-lg">
                <strong className="text-foreground">If you implement our strategies</strong> and don't see measurable improvement in patient engagement, staff retention, or workflow efficiency within 90 days, we'll work with you until you do—at no additional cost.
              </p>
              <div className="grid sm:grid-cols-3 gap-4 pt-6">
                <div className="text-center p-4 bg-background rounded-lg">
                  <div className="text-2xl font-bold text-primary mb-2">90 Days</div>
                  <div className="text-sm">Results Timeline</div>
                </div>
                <div className="text-center p-4 bg-background rounded-lg">
                  <div className="text-2xl font-bold text-primary mb-2">100%</div>
                  <div className="text-sm">Satisfaction Guaranteed</div>
                </div>
                <div className="text-center p-4 bg-background rounded-lg">
                  <div className="text-2xl font-bold text-primary mb-2">No Risk</div>
                  <div className="text-sm">Money-Back Promise</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Not Sure Where to Start?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book a free Puzzle Pyramid Strategy Session and we'll help you choose the right solution for your practice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild data-testid="button-book-session-shop">
              <a href="#book-session">
                Book Free Strategy Session
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild data-testid="button-contact-shop">
              <a href="/contact">
                Contact Us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

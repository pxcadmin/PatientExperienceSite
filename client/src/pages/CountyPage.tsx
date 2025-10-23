import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, MapPin, Users, TrendingUp, Phone } from "lucide-react";
import { Link, useRoute } from "wouter";

const COUNTY_DATA: Record<string, {
  name: string;
  region: string;
  population: string;
  medicalPractices: string;
}> = {
  "orange": { name: "Orange County", region: "Central Florida", population: "1.4M+", medicalPractices: "2,500+" },
  "seminole": { name: "Seminole County", region: "Central Florida", population: "470K+", medicalPractices: "800+" },
  "lake": { name: "Lake County", region: "Central Florida", population: "380K+", medicalPractices: "600+" },
  "polk": { name: "Polk County", region: "Central Florida", population: "720K+", medicalPractices: "1,200+" },
  "volusia": { name: "Volusia County", region: "Central Florida", population: "550K+", medicalPractices: "900+" },
  "osceola": { name: "Osceola County", region: "Central Florida", population: "390K+", medicalPractices: "650+" },
  "miami-dade": { name: "Miami-Dade County", region: "Southern Florida", population: "2.7M+", medicalPractices: "4,500+" },
  "broward": { name: "Broward County", region: "Southern Florida", population: "2.0M+", medicalPractices: "3,200+" },
  "palm-beach": { name: "Palm Beach County", region: "Southern Florida", population: "1.5M+", medicalPractices: "2,800+" },
  "lee": { name: "Lee County", region: "Southern Florida", population: "790K+", medicalPractices: "1,400+" },
  "collier": { name: "Collier County", region: "Southern Florida", population: "390K+", medicalPractices: "750+" },
  "hillsborough": { name: "Hillsborough County", region: "Southern Florida", population: "1.5M+", medicalPractices: "2,600+" },
  "pinellas": { name: "Pinellas County", region: "Southern Florida", population: "980K+", medicalPractices: "1,800+" },
  "sarasota": { name: "Sarasota County", region: "Southern Florida", population: "440K+", medicalPractices: "850+" },
  "manatee": { name: "Manatee County", region: "Southern Florida", population: "410K+", medicalPractices: "700+" },
  "charlotte": { name: "Charlotte County", region: "Southern Florida", population: "190K+", medicalPractices: "380+" },
};

export default function CountyPage() {
  const [, params] = useRoute("/services/:county");
  const countySlug = params?.county || "";
  const county = COUNTY_DATA[countySlug];

  if (!county) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <h1 className="text-4xl font-bold mb-4">County Not Found</h1>
        <p className="text-muted-foreground mb-8">The county you're looking for doesn't exist.</p>
        <Button asChild>
          <Link href="/services">
            <a>Back to Services</a>
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-muted/20">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <MapPin className="h-6 w-6 text-primary" />
            <span className="text-lg text-muted-foreground">{county.region}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Transform Your <span className="text-[#00ebff]">{county.name}</span> Practice
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Serving medical practices in {county.name} with AI-powered patient experience solutions, proven leadership development, and sustainable growth frameworks.
          </p>
          <Button size="lg" className="text-lg px-8 py-6 h-auto" asChild data-testid="button-book-county">
            <a href="#book-session">
              Book Your Free Strategy Session
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </section>

      {/* County Stats */}
      <section className="py-12 bg-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">
              {county.name} Healthcare Market
            </h2>
            <p className="text-muted-foreground">
              Serving the growing healthcare needs of {county.region}
            </p>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            <Card className="text-center hover-elevate">
              <CardHeader>
                <Users className="h-12 w-12 mx-auto mb-2 text-primary" />
                <CardTitle className="text-3xl">{county.population}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Population Served</p>
              </CardContent>
            </Card>
            <Card className="text-center hover-elevate">
              <CardHeader>
                <TrendingUp className="h-12 w-12 mx-auto mb-2 text-primary" />
                <CardTitle className="text-3xl">{county.medicalPractices}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Medical Practices</p>
              </CardContent>
            </Card>
            <Card className="text-center hover-elevate">
              <CardHeader>
                <MapPin className="h-12 w-12 mx-auto mb-2 text-primary" />
                <CardTitle className="text-3xl">Local</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Expert Support</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Offered */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Services for <span className="text-primary">{county.name}</span> Practices
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Location-specific expertise tailored to your community's unique healthcare landscape
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "The Unified PX System™",
                description: "Our complete three-framework methodology customized for {county.name} practices.",
                features: ["Puzzle Pyramid™ Deployment", "IMPACT Framework™ Integration", "AI-Fueled PX Cycle™ Activation"],
              },
              {
                title: "Local Market Expertise",
                description: "Deep understanding of {county.region} healthcare market dynamics and patient demographics.",
                features: ["Competitive landscape analysis", "Local referral network optimization", "Community engagement strategies"],
              },
              {
                title: "Practice Transformation",
                description: "Comprehensive assessment and implementation support for {county.name} medical practices.",
                features: ["Staff engagement & retention", "Patient experience optimization", "Workflow automation"],
              },
              {
                title: "Ongoing Support",
                description: "Continuous guidance and community access for sustained excellence.",
                features: ["Monthly coaching calls", "Practice Professionals Playground™", "24/7 resource access"],
              },
            ].map((service, i) => (
              <Card key={i} className="hover-elevate">
                <CardHeader>
                  <CardTitle className="text-xl">{service.title.replace("{county.name}", county.name).replace("{county.region}", county.region)}</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {service.description.replace("{county.name}", county.name).replace("{county.region}", county.region)}
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-start space-x-2 text-sm">
                        <span className="text-primary mt-1">•</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-accent/10 to-primary/10" id="book-session">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Transform Your {county.name} Practice?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join other successful practices in {county.region} that have discovered the power of The Unified PX System™.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild data-testid="button-contact-county">
              <Link href="/contact">
                <a>
                  Book Your Free Strategy Session
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-background/50 backdrop-blur" asChild data-testid="button-call-county">
              <a href="tel:+1234567890">
                <Phone className="mr-2 h-5 w-5" />
                Call Us Now
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, ArrowRight, User } from "lucide-react";
import { Link } from "wouter";

// Sample blog posts for display
const samplePosts = [
  {
    id: "1",
    title: "The Hidden Cost of Staff Turnover in Medical Practices",
    slug: "hidden-cost-staff-turnover",
    excerpt: "Staff turnover costs medical practices far more than just recruitment expenses. Discover the true impact on patient care, team morale, and your bottom line.",
    category: "Staff Management",
    author: "Jennifer Radu",
    publishedDate: new Date("2024-01-15"),
    featured: true,
    featuredImage: null,
  },
  {
    id: "2",
    title: "5 AI Tools That Are Transforming Patient Experience",
    slug: "ai-tools-patient-experience",
    excerpt: "From intelligent scheduling to personalized communication, these AI-powered tools are helping practices deliver exceptional patient experiences.",
    category: "Technology",
    author: "Jennifer Radu",
    publishedDate: new Date("2024-01-10"),
    featured: false,
    featuredImage: null,
  },
  {
    id: "3",
    title: "Why Your Patient Satisfaction Scores Aren't Improving",
    slug: "patient-satisfaction-scores",
    excerpt: "You've tried everything, but your scores remain flat. Here's what you're missing about the real drivers of patient satisfaction.",
    category: "Patient Experience",
    author: "Jennifer Radu",
    publishedDate: new Date("2024-01-05"),
    featured: false,
    featuredImage: null,
  },
  {
    id: "4",
    title: "The Puzzle Pyramid Approach to Practice Transformation",
    slug: "puzzle-pyramid-approach",
    excerpt: "Learn how our proprietary Engage-Educate-Excel methodology creates lasting change in medical practices.",
    category: "PXC Insights",
    author: "Jennifer Radu",
    publishedDate: new Date("2023-12-28"),
    featured: false,
    featuredImage: null,
  },
  {
    id: "5",
    title: "Building a Culture of Engagement: A Healthcare Leader's Guide",
    slug: "building-culture-engagement",
    excerpt: "Engaged staff deliver better patient care. Here's your roadmap to creating a workplace where everyone thrives.",
    category: "Leadership",
    author: "Jennifer Radu",
    publishedDate: new Date("2023-12-20"),
    featured: false,
    featuredImage: null,
  },
  {
    id: "6",
    title: "How to Reduce No-Shows Without Annoying Your Patients",
    slug: "reduce-no-shows",
    excerpt: "No-shows drain revenue and disrupt schedules. Discover proven strategies that work without frustrating your patients.",
    category: "Operations",
    author: "Jennifer Radu",
    publishedDate: new Date("2023-12-15"),
    featured: false,
    featuredImage: null,
  },
];

const categories = ["All", "Patient Experience", "Staff Management", "Leadership", "Technology", "Operations", "PXC Insights"];

export default function Blog() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-background via-background to-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            PXC <span className="text-primary">Insights</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Expert guidance on patient experience, practice management, and healthcare transformation from the team at Patient eXperience Consulting.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-card border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className="hover-elevate"
                data-testid={`button-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      {samplePosts.find(p => p.featured) && (
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-4">
              <Badge variant="default" className="mb-2">Featured Article</Badge>
            </div>
            <Card className="hover-elevate">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-muted/50 rounded-l-lg flex items-center justify-center p-12">
                  <div className="text-6xl">📊</div>
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <Badge className="w-fit mb-2">{samplePosts[0].category}</Badge>
                  <h2 className="text-3xl font-bold mb-4">{samplePosts[0].title}</h2>
                  <p className="text-muted-foreground mb-6">{samplePosts[0].excerpt}</p>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{samplePosts[0].author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{samplePosts[0].publishedDate.toLocaleDateString()}</span>
                    </div>
                  </div>
                  <Button asChild data-testid="button-read-featured">
                    <Link href={`/blog/${samplePosts[0].slug}`}>
                      <a>
                        Read Article
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    </Link>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Blog Grid */}
      <section className="py-12 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {samplePosts.filter(p => !p.featured).map((post) => (
              <Card key={post.id} className="hover-elevate flex flex-col" data-testid={`card-post-${post.id}`}>
                <div className="bg-muted/50 h-48 rounded-t-lg flex items-center justify-center">
                  <div className="text-5xl">
                    {post.category === "Technology" && "💻"}
                    {post.category === "Patient Experience" && "😊"}
                    {post.category === "Leadership" && "👔"}
                    {post.category === "Operations" && "⚙️"}
                    {post.category === "PXC Insights" && "🧩"}
                    {post.category === "Staff Management" && "👥"}
                  </div>
                </div>
                <CardHeader>
                  <Badge className="w-fit mb-2">{post.category}</Badge>
                  <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                  <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{post.publishedDate.toLocaleDateString()}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full" asChild data-testid={`button-read-${post.id}`}>
                    <Link href={`/blog/${post.slug}`}>
                      <a>
                        Read More
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-20 bg-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Stay <span className="text-primary">Informed</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get the latest insights on patient experience and practice transformation delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              data-testid="input-newsletter-email"
            />
            <Button size="default" className="whitespace-nowrap" data-testid="button-subscribe">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

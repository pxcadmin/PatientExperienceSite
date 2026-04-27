import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Calendar } from "lucide-react";

const LATEST = [
  {
    slug: "hidden-cost-staff-turnover",
    title: "The Hidden Cost of Staff Turnover in Medical Practices",
    excerpt:
      "Why turnover costs your practice 3x what you think — and the AI-powered playbook to plug the leak.",
    category: "Staff Management",
    date: "Jan 15, 2024",
  },
  {
    slug: "ai-tools-patient-experience",
    title: "5 AI Tools That Are Transforming Patient Experience",
    excerpt:
      "From smart scheduling to intelligent triage — the exact tools Florida practices are deploying right now.",
    category: "Technology",
    date: "Jan 10, 2024",
  },
  {
    slug: "patient-satisfaction-scores",
    title: "Why Your Patient Satisfaction Scores Aren't Improving",
    excerpt:
      "You've tried the surveys, the gift cards, the staff trainings — here's what you're actually missing.",
    category: "Patient Experience",
    date: "Jan 5, 2024",
  },
];

/**
 * LatestArticles — three-card "from the blog" block. Place near the
 * bottom of long marketing pages to surface fresh content + boost
 * internal-linking signal for SEO.
 */
export function LatestArticles() {
  return (
    <section className="py-20 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#47d8ff] font-bold mb-2">
              From the PXC Insights Blog
            </p>
            <h2
              className="text-3xl sm:text-4xl font-bold text-white"
              style={{ fontFamily: "Nunito, sans-serif" }}
            >
              Latest <span className="text-[#FB0000]">Field Notes</span>
            </h2>
          </div>
          <Button
            variant="outline"
            className="border-[#47d8ff] text-[#47d8ff] hover:bg-[#47d8ff]/10 self-start sm:self-end"
            asChild
            data-testid="button-all-articles"
          >
            <Link href="/blog">
              All Articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {LATEST.map((post) => (
            <Card
              key={post.slug}
              className="pxc-card-lift bg-white/5 border-white/10 flex flex-col"
              data-testid={`latest-card-${post.slug}`}
            >
              <CardHeader>
                <Badge className="w-fit mb-2 bg-[#47d8ff] text-black hover:bg-[#47d8ff]">
                  {post.category}
                </Badge>
                <CardTitle className="text-white text-lg leading-snug line-clamp-2">
                  {post.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-sm text-[#AEA1EA] mb-4 flex-1 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-xs text-[#AEA1EA]">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs font-bold text-[#47d8ff] hover:underline inline-flex items-center gap-1"
                    data-testid={`latest-link-${post.slug}`}
                  >
                    Read
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

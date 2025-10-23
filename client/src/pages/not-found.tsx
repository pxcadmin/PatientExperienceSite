import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="text-8xl font-bold text-primary">404</div>
        <h1 className="text-3xl sm:text-4xl font-bold">Page Not Found</h1>
        <p className="text-lg text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button size="lg" asChild data-testid="button-home">
            <Link href="/">
              <a>
                <Home className="mr-2 h-5 w-5" />
                Go Home
              </a>
            </Link>
          </Button>
          <Button size="lg" variant="outline" onClick={() => window.history.back()} data-testid="button-back">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}

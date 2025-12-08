import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 bg-black">
      <div className="text-center space-y-6 max-w-md">
        <div className="text-8xl font-bold text-[#B2EBF9]">404</div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white">Page Not Found</h1>
        <p className="text-lg text-[#AEA1EA]">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Button 
            size="lg" 
            className="bg-[#FB0000] hover:bg-[#FB0000] text-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_8px_25px_rgba(251,0,0,0.5)]"
            asChild 
            data-testid="button-home"
          >
            <Link href="/">
              <Home className="mr-2 h-5 w-5" />
              Go Home
            </Link>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-[#B2EBF9] text-[#B2EBF9] hover:bg-[#B2EBF9]/10"
            onClick={() => window.history.back()} 
            data-testid="button-back"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
}

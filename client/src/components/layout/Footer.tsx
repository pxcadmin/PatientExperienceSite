import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="text-xl font-bold">
              <span className="text-[#FB0000]">PX</span>
              <span className="text-white">C</span>
            </div>
            <p className="text-sm text-[#AEA1EA]">
              Transforming medical practices through AI-powered patient experience, proven leadership systems, and scalable growth frameworks.
            </p>
            <div className="flex items-center space-x-2 text-sm text-[#AEA1EA]">
              <MapPin className="h-4 w-4 text-[#FB0000]" />
              <span>Serving Central & Southern Florida</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <a className="text-sm text-[#AEA1EA] hover:text-[#B2EBF9] transition-colors" data-testid="footer-link-home">
                    Home
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/about">
                  <a className="text-sm text-[#AEA1EA] hover:text-[#B2EBF9] transition-colors" data-testid="footer-link-about">
                    About
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <a className="text-sm text-[#AEA1EA] hover:text-[#B2EBF9] transition-colors" data-testid="footer-link-services">
                    Services
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/blog">
                  <a className="text-sm text-[#AEA1EA] hover:text-[#B2EBF9] transition-colors" data-testid="footer-link-blog">
                    Blog
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/shop">
                  <a className="text-sm text-[#AEA1EA] hover:text-[#B2EBF9] transition-colors" data-testid="footer-link-shop">
                    The Puzzle Shop
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-sm text-[#AEA1EA] hover:text-[#B2EBF9] transition-colors" data-testid="footer-link-contact">
                    Contact
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Our Services</h3>
            <ul className="space-y-2 text-sm text-[#AEA1EA]">
              <li>The Unified PX System</li>
              <li>IMPACT Framework</li>
              <li>Puzzle Pyramid Deployment</li>
              <li>AI-Fueled PX Cycle</li>
              <li>Practice Diagnosis Intensive</li>
              <li>Practice Professionals Playground</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Mail className="h-4 w-4 mt-0.5 text-[#FB0000]" />
                <a
                  href="mailto:info@patientexperienceconsulting.com"
                  className="text-sm text-[#AEA1EA] hover:text-[#B2EBF9] transition-colors"
                  data-testid="footer-link-email"
                >
                  info@patientexperienceconsulting.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="h-4 w-4 mt-0.5 text-[#FB0000]" />
                <a
                  href="tel:+1234567890"
                  className="text-sm text-[#AEA1EA] hover:text-[#B2EBF9] transition-colors"
                  data-testid="footer-link-phone"
                >
                  (123) 456-7890
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center text-sm">
            <div>
              <div className="font-semibold text-white">20+ Years</div>
              <div className="text-[#AEA1EA]">Healthcare Experience</div>
            </div>
            <div>
              <div className="font-semibold text-white">200+</div>
              <div className="text-[#AEA1EA]">Professionals Trained</div>
            </div>
            <div>
              <div className="font-semibold text-white">Proven</div>
              <div className="text-[#AEA1EA]">Transformation Metrics</div>
            </div>
            <div>
              <div className="font-semibold text-white">Proprietary</div>
              <div className="text-[#AEA1EA]">3-Framework System</div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="font-semibold text-white">Hands-On</div>
              <div className="text-[#AEA1EA]">Implementation Partner</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-[#AEA1EA]">
            {new Date().getFullYear()} Patient eXperience Consulting. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-[#AEA1EA]">
            <a href="#" className="hover:text-[#B2EBF9] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#B2EBF9] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#B2EBF9] transition-colors">HIPAA Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Link } from "wouter";
import { Mail, Phone, MapPin } from "lucide-react";

import _75_75_lOGO from "@assets/75 75 lOGO.png";

export function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="space-y-4">
            <img 
              src={_75_75_lOGO} 
              alt="Patient Experience Consulting" 
              className="h-16 w-auto"
            />
            <p className="text-sm text-[#AEA1EA]">
              Transforming medical practices through AI-powered patient experience, proven leadership systems, and scalable growth frameworks.
            </p>
            <div className="flex items-center space-x-2 text-sm text-[#AEA1EA]">
              <MapPin className="h-4 w-4 text-[#FB0000]" />
              <span className="text-[#ff000c]">Serving Central &amp; Southern Florida &amp; Nationwide</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-[#AEA1EA] hover:text-[#47d8ff] transition-colors" data-testid="footer-link-home">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-[#AEA1EA] hover:text-[#47d8ff] transition-colors" data-testid="footer-link-about">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-[#AEA1EA] hover:text-[#47d8ff] transition-colors" data-testid="footer-link-services">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-[#AEA1EA] hover:text-[#47d8ff] transition-colors" data-testid="footer-link-blog">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-[#AEA1EA] hover:text-[#47d8ff] transition-colors" data-testid="footer-link-contact">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Our Offer Stack</h3>
            <ul className="space-y-2 text-sm text-[#AEA1EA]">
              <li>
                <Link href="/services#assessment" className="hover:text-[#47d8ff] transition-colors" data-testid="footer-link-assessment">
                  Practice Clarity & AI Readiness Assessment™
                </Link>
              </li>
              <li>
                <Link href="/services#impact" className="hover:text-[#47d8ff] transition-colors" data-testid="footer-link-impact">
                  PXC IMPACT Blueprint™
                </Link>
              </li>
              <li>
                <Link href="/services#excel" className="hover:text-[#47d8ff] transition-colors" data-testid="footer-link-excel">
                  EXCEL Transformation Partnership™
                </Link>
              </li>
              <li>
                <Link href="/services#playground" className="hover:text-[#47d8ff] transition-colors" data-testid="footer-link-playground">
                  Practice Professionals Playground™
                </Link>
              </li>
              <li>
                <Link href="/services#blueprint-day" className="hover:text-[#47d8ff] transition-colors" data-testid="footer-link-blueprint-day">
                  AI Blueprint Day™
                </Link>
              </li>
              <li>
                <Link href="/ai-readiness-score" className="hover:text-[#47d8ff] transition-colors" data-testid="footer-link-readiness">
                  AI Readiness Score™
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <Mail className="h-4 w-4 mt-0.5 text-[#FB0000]" />
                <a
                  href="mailto:impact@patientexperienceconsulting.com"
                  className="text-sm text-[#AEA1EA] hover:text-[#47d8ff] transition-colors"
                  data-testid="footer-link-email"
                >
                  impact@patientexperienceconsulting.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Phone className="h-4 w-4 mt-0.5 text-[#FB0000]" />
                <a href="tel:+19412392309" className="text-sm text-[#AEA1EA] hover:text-white transition-colors" data-testid="footer-link-phone">
                  (941) 239-2309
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
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#AEA1EA]">
            {new Date().getFullYear()} Patient eXperience Consulting. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-[#AEA1EA]">
            <a href="#" className="hover:text-[#47d8ff] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#47d8ff] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#47d8ff] transition-colors">HIPAA Compliance</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

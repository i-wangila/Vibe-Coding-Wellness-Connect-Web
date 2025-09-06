import { Heart, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-emerald-900 to-teal-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-white bg-opacity-20 rounded-lg backdrop-blur-sm">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold">WellnessConnect</span>
            </div>
            <p className="text-emerald-100 text-sm leading-relaxed">
              Your trusted partner in wellness and healthcare. We provide comprehensive 
              mental health support, professional homecare, and personalized fitness coaching.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-emerald-100">
              <li><a href="/" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="/services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="space-y-3 text-emerald-100">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-emerald-300" />
                <a href="mailto:i.wabwiles@gmail.com" className="hover:text-white transition-colors">
                  i.wabwiles@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-emerald-300" />
                <a href="tel:+254740109195" className="hover:text-white transition-colors">
                  +254 740 109 195
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-emerald-800 text-center text-emerald-200">
          <p>&copy; 2024 WellnessConnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

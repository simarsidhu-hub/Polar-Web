import { Truck, MapPin, Mail, Phone, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-white py-16 border-t border-white/10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Truck className="h-6 w-6 text-secondary" />
              <span className="text-2xl font-display font-bold">
                POLAR <span className="text-secondary">LOGISTICS</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Manitoba's most trusted last-mile delivery partner. We connect businesses to customers with speed, precision, and care.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-display font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-secondary transition-colors">Track a Package</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Request a Quote</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Our Services</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-display font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Same-Day Delivery</li>
              <li>Scheduled Pickups</li>
              <li>Medical Courier</li>
              <li>Legal Document Delivery</li>
              <li>E-commerce Fulfillment</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-display font-bold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-secondary shrink-0" />
                <span>46 Kushner Crescent,<br />Winnipeg, MB R2P 0P1</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-secondary shrink-0" />
                <span>(204) 555-0123</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-secondary shrink-0" />
                <span>info@polarlogistics.ca</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Polar Logistics. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Facebook className="h-5 w-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter className="h-5 w-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Linkedin className="h-5 w-5" /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

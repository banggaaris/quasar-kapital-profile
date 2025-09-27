import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded bg-gradient-to-br from-quasar-blue to-quasar-gold flex items-center justify-center">
                <span className="text-white font-bold text-sm">QK</span>
              </div>
              <div>
                <h3 className="text-lg font-bold">PT Quasar Kapital</h3>
                <p className="text-xs text-gray-400">Investment & Restructuring Advisory</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Leading investment and restructuring advisory firm providing strategic financial solutions
              for businesses across Indonesia.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="text-gray-400 hover:text-quasar-blue transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-quasar-blue transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 quasar-gold">Quick Links</h4>
            <nav className="space-y-2">
              <Link to="/" className="block text-gray-400 hover:text-white transition-colors">
                Home
              </Link>
              <Link to="/about" className="block text-gray-400 hover:text-white transition-colors">
                About Us
              </Link>
              <Link to="/team" className="block text-gray-400 hover:text-white transition-colors">
                Team
              </Link>
              <Link to="/services" className="block text-gray-400 hover:text-white transition-colors">
                Services
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 quasar-gold">Services</h4>
            <nav className="space-y-2">
              <Link to="/services" className="block text-gray-400 hover:text-white transition-colors">
                Investment Advisory
              </Link>
              <Link to="/services" className="block text-gray-400 hover:text-white transition-colors">
                Restructuring Services
              </Link>
              <Link to="/services" className="block text-gray-400 hover:text-white transition-colors">
                Financial Planning
              </Link>
              <Link to="/services" className="block text-gray-400 hover:text-white transition-colors">
                Risk Management
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 quasar-gold">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-quasar-blue mt-0.5 flex-shrink-0" />
                <div className="text-gray-400 text-sm">
                  <p>Jl. Sudirman No. 123</p>
                  <p>Jakarta 12190, Indonesia</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-quasar-blue flex-shrink-0" />
                <span className="text-gray-400 text-sm">+62 21 1234 5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-quasar-blue flex-shrink-0" />
                <span className="text-gray-400 text-sm">info@quasarkapital.id</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm">
            © {currentYear} PT Quasar Kapital. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm text-gray-400 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import { Facebook, Twitter, Instagram, Youtube, Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#333545] text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 border-b border-slate-600 pb-12">
          
          {/* Brand & About */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl font-bold tracking-tight text-white">
                Movie<span className="text-bms-red">Tickets</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6 font-medium text-slate-400">
              The ultimate destination for booking tickets to your favorite movies, sports, and live events. Experience entertainment like never before.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center hover:bg-bms-red hover:text-white transition-colors">
                <Facebook className="w-5 h-5 cursor-pointer" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center hover:bg-bms-red hover:text-white transition-colors">
                <Twitter className="w-5 h-5 cursor-pointer" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center hover:bg-bms-red hover:text-white transition-colors">
                <Instagram className="w-5 h-5 cursor-pointer" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center hover:bg-bms-red hover:text-white transition-colors">
                <Youtube className="w-5 h-5 cursor-pointer" />
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Contact Us</h4>
            <ul className="space-y-4 font-medium text-sm text-slate-400">
              <li className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
                <Phone className="w-5 h-5 text-bms-red" />
                <span>+91 1800 123 4567</span>
              </li>
              <li className="flex items-center gap-3 hover:text-white transition-colors cursor-pointer">
                <Mail className="w-5 h-5 text-bms-red" />
                <span>support@movietickets.com</span>
              </li>
              <li className="flex items-start gap-3 hover:text-white transition-colors cursor-pointer">
                <MapPin className="w-5 h-5 text-bms-red shrink-0" />
                <span>123 Entertainment Avenue, Film City, Mumbai 400065</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Quick Links</h4>
            <ul className="space-y-3 font-medium text-sm text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-bms-red rounded-full"></span>About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-bms-red rounded-full"></span>Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-bms-red rounded-full"></span>Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 bg-bms-red rounded-full"></span>FAQs</a></li>
            </ul>
          </div>

          {/* Help Center */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 tracking-wide">Help Center</h4>
            <div className="bg-slate-700/50 p-5 rounded-xl border border-slate-600">
              <p className="text-sm mb-4 font-medium text-slate-300">Need help with your booking?</p>
              <button className="w-full py-2.5 bg-bms-red hover:bg-bms-redHover text-white font-bold rounded-lg transition-colors">
                Chat with Support
              </button>
            </div>
          </div>
        </div>

        <div className="text-center text-sm font-medium text-slate-500">
          <p>&copy; {new Date().getFullYear()} MovieTickets Pvt. Ltd. All Rights Reserved.</p>
          <p className="mt-2 text-xs">The content and images used on this site are copyright protected and copyrights vests with the respective owners.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

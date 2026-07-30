import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  Shield,
  Heart
} from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-700 to-emerald-800 flex items-center justify-center text-white shadow-lg">
                <GraduationCap className="w-7 h-7 text-amber-300" />
              </div>
              <div>
                <h3 className="font-extrabold text-xl text-white font-serif tracking-wide">
                  METCO GHANA
                </h3>
                <p className="text-xs text-teal-400 font-medium">Methodist College of Education</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Located at Akyem Asene Aboabo in the Eastern Region of Ghana. Dedicated to nurturing disciplined, highly competent, and patriotic teacher educators since 1952.
            </p>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs text-amber-300 font-serif italic">
              "Motto: Knowledge, Character, and Service"
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wider uppercase text-xs text-teal-400">
              Quick Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-amber-300 transition-colors flex items-center gap-2">
                  <span>About METCO Governance</span>
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-amber-300 transition-colors flex items-center gap-2">
                  <span>Bachelor of Education Degrees</span>
                </Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:text-amber-300 transition-colors flex items-center gap-2">
                  <span>Admission Portal & Requirements</span>
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-amber-300 transition-colors flex items-center gap-2">
                  <span>Photo & Video Gallery</span>
                </Link>
              </li>
              <li>
                <Link to="/co-curricular" className="hover:text-amber-300 transition-colors flex items-center gap-2">
                  <span>Cadet Corps & SRC Clubs</span>
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-amber-300 transition-colors flex items-center gap-2">
                  <span>Latest Campus News & Events</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Academic Departments */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wider uppercase text-xs text-teal-400">
              Academic Departments
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>Science & Mathematics Education</li>
              <li>Primary & Early Childhood Education</li>
              <li>Languages & Social Studies</li>
              <li>Technical & Vocational Education</li>
              <li>Education & Professional Studies</li>
            </ul>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-950 border border-teal-800 text-teal-300 text-xs font-semibold">
                <Shield className="w-3.5 h-3.5" />
                Affiliated to University of Ghana
              </span>
            </div>
          </div>

          {/* Contact & Location */}
          <div className="space-y-4">
            <h4 className="text-white font-bold text-base tracking-wider uppercase text-xs text-teal-400">
              Campus Location
            </h4>
            <div className="space-y-3 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span>P.O. Box 45, Akyem Asene Aboabo, Birim Central Municipal, Eastern Region, Ghana</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+233 24 456 7890 / +233 20 123 4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span>info@metco.edu.gh / registrar@metco.edu.gh</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Mon - Fri: 8:00 AM - 5:00 PM GMT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Methodist College of Education (METCO). All Rights Reserved.</p>
          <div className="flex items-center gap-4">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span className="text-teal-400">Akyem Asene Aboabo, Ghana</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

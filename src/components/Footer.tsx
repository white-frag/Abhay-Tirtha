import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-br from-orange-900 via-orange-800 to-orange-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <span className="text-orange-600 font-bold text-lg">AT</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Abhay Tirtha</h3>
                <p className="text-sm text-orange-200">ISKCON Newtown</p>
              </div>
            </div>
            <p className="text-orange-100 text-sm leading-relaxed">
              {t('heroTagline')}
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t('quickLinks')}</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('home')} className="text-orange-100 hover:text-white transition-colors">
                  {t('home')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="text-orange-100 hover:text-white transition-colors">
                  {t('about')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('seva-programs')} className="text-orange-100 hover:text-white transition-colors">
                  {t('sevaPrograms')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('progress')} className="text-orange-100 hover:text-white transition-colors">
                  {t('progress')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('gallery')} className="text-orange-100 hover:text-white transition-colors">
                  {t('gallery')}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t('contactUs')}</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-orange-300 flex-shrink-0 mt-0.5" />
                <span className="text-orange-100 text-sm">ISKCON Newtown, West Bengal, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-orange-300" />
                <span className="text-orange-100 text-sm">+91-XXXXXXXXXX</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-orange-300" />
                <span className="text-orange-100 text-sm">seva@abhaytirtha.org</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">{t('followUs')}</h4>
            <div className="flex space-x-3 mb-6">
              <a href="#" className="w-10 h-10 bg-orange-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-orange-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-orange-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-orange-700 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
            <button
              onClick={() => onNavigate('donate')}
              className="w-full bg-white text-orange-600 px-4 py-2.5 rounded-full font-semibold hover:bg-orange-50 transition-all shadow-lg"
            >
              {t('donateNow')}
            </button>
          </div>
        </div>

        <div className="border-t border-orange-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-orange-200 text-sm">
              &copy; 2025 Abhay Tirtha - ISKCON Newtown. {t('allRightsReserved')}
            </p>
            <div className="flex space-x-6">
              <button className="text-orange-200 hover:text-white text-sm transition-colors">
                {t('privacyPolicy')}
              </button>
              <button className="text-orange-200 hover:text-white text-sm transition-colors">
                {t('termsConditions')}
              </button>
              <button className="text-orange-200 hover:text-white text-sm transition-colors">
                {t('donationPolicy')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

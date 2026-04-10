import { useTranslation } from 'react-i18next';
import { Linkedin, Twitter, Mail } from 'lucide-react';

export function Footer() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F172A] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex flex-col md:flex-row ${isRTL ? 'md:flex-row-reverse' : ''} items-center justify-between gap-6`}>
          {/* Logo & Copyright */}
          <div className={`text-center md:text-left ${isRTL ? 'md:text-right' : ''}`}>
            <div className="text-2xl font-bold text-white mb-2">ESC</div>
            <p className="text-white/60 text-sm">
              © {currentYear} {t('footer.copyright')}
            </p>
          </div>

          {/* Social Links */}
          <div className={`flex ${isRTL ? 'flex-row-reverse' : ''} items-center gap-4`}>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-[#CA8A04] hover:text-white transition-all"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-[#CA8A04] hover:text-white transition-all"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-[#CA8A04] hover:text-white transition-all"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

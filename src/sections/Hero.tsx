import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { ArrowRight, ChevronDown } from 'lucide-react';

export function Hero() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const handleScrollToServices = () => {
    const element = document.querySelector('#services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#334155]"
    >
      {/* Background Pattern - Subtle Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath fill-rule='evenodd' d='M0 0h1v40H0V0zm39 0h1v40h-1V0zM0 0h40v1H0V0zm0 39h40v1H0v-1z'/%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Decorative Elements - Softer and positioned away from content */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#CA8A04]/10 rounded-full blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#CA8A04]/5 rounded-full blur-3xl translate-x-1/2" />

      {/* Content - Added pt-20 to account for fixed navbar */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-16">
        <div className="space-y-6">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20">
            <span className="w-2 h-2 rounded-full bg-[#CA8A04] animate-pulse" />
            <span className="text-sm text-white/90 font-medium">
              {isRTL ? 'شريكك الموثوق في الشرق الأوسط' : '中国企业出海中东的专业伙伴'}
            </span>
          </div>

          {/* Title - Better contrast */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight drop-shadow-lg">
            {t('hero.title')}
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-[#CA8A04] font-semibold drop-shadow-md">
            {t('hero.subtitle')}
          </p>

          {/* Description - Better readability */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-white/80 leading-relaxed">
            {t('hero.description')}
          </p>

          {/* CTA Buttons */}
          <div className={`flex flex-col sm:flex-row gap-4 justify-center pt-6 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
            <Button
              size="lg"
              onClick={handleScrollToServices}
              className="bg-[#CA8A04] hover:bg-[#A16207] text-white px-8 py-6 text-base font-semibold rounded-full group shadow-lg shadow-[#CA8A04]/25"
            >
              {t('hero.cta')}
              <ArrowRight className={`ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 ${isRTL ? 'rotate-180' : ''}`} />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleScrollToContact}
              className="border-2 border-white text-white bg-white/10 hover:bg-white/20 hover:border-white px-8 py-6 text-base font-semibold rounded-full shadow-lg"
            >
              {t('hero.contact')}
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="h-8 w-8 text-white/40" />
      </div>
    </section>
  );
}

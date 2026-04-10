import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Users, Megaphone, Building2, CreditCard } from 'lucide-react';

const serviceIcons = [
  Search,
  Users,
  Megaphone,
  Building2,
  CreditCard,
];

export function Services() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const services = [
    { key: 'research', icon: serviceIcons[0] },
    { key: 'channels', icon: serviceIcons[1] },
    { key: 'branding', icon: serviceIcons[2] },
    { key: 'compliance', icon: serviceIcons[3] },
    { key: 'finance', icon: serviceIcons[4] },
  ];

  return (
    <section id="services" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
            {t('services.title')}
          </h2>
          <p className="text-lg text-[#334155] max-w-2xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.key}
                className="group bg-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <CardContent className="p-8">
                  <div className={`flex ${isRTL ? 'flex-row-reverse' : ''} gap-6`}>
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#CA8A04] to-[#A16207] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-7 w-7 text-white" />
                      </div>
                    </div>
                    <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                      <h3 className="text-xl font-bold text-[#0F172A] mb-3 group-hover:text-[#CA8A04] transition-colors">
                        {t(`services.items.${service.key}.title`)}
                      </h3>
                      <p className="text-[#334155] leading-relaxed">
                        {t(`services.items.${service.key}.description`)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

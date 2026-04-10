import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { DollarSign, Zap, Network } from 'lucide-react';

const advantageIcons = [
  DollarSign,
  Zap,
  Network,
];

export function About() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const advantages = [
    { key: 'cost', icon: advantageIcons[0] },
    { key: 'speed', icon: advantageIcons[1] },
    { key: 'channels', icon: advantageIcons[2] },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
            {t('about.title')}
          </h2>
          <p className="text-lg text-[#334155] max-w-2xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>

        {/* About Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left: Description */}
          <div className={`space-y-6 ${isRTL ? 'text-right' : 'text-left'}`}>
            <p className="text-lg text-[#334155] leading-relaxed">
              {t('about.description')}
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-[#F8FAFC] rounded-full">
                <span className="w-2 h-2 rounded-full bg-[#CA8A04]" />
                <span className="text-sm font-medium text-[#0F172A]">
                  {isRTL ? 'الصناعة' : '制造业'}
                </span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-[#F8FAFC] rounded-full">
                <span className="w-2 h-2 rounded-full bg-[#CA8A04]" />
                <span className="text-sm font-medium text-[#0F172A]">
                  {isRTL ? 'الطاقة' : '能源'}
                </span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-[#F8FAFC] rounded-full">
                <span className="w-2 h-2 rounded-full bg-[#CA8A04]" />
                <span className="text-sm font-medium text-[#0F172A]">
                  {isRTL ? 'الهندسة' : '工程'}
                </span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-[#F8FAFC] rounded-full">
                <span className="w-2 h-2 rounded-full bg-[#CA8A04]" />
                <span className="text-sm font-medium text-[#0F172A]">
                  {isRTL ? 'الصناعة الخفيفة' : '轻工'}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Image/Visual */}
          <div className="relative">
            <div className="aspect-video rounded-2xl overflow-hidden bg-gradient-to-br from-[#0F172A] to-[#334155] flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-6xl font-bold text-[#CA8A04] mb-4">ESC</div>
                <div className="text-white/80 text-lg">
                  {isRTL ? 'جسر الأعمال بين الصين والشرق الأوسط' : 'Bridging China & Middle East'}
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[#CA8A04]/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#0F172A]/10 rounded-full blur-2xl" />
          </div>
        </div>

        {/* Advantages */}
        <div>
          <h3 className="text-2xl font-bold text-[#0F172A] text-center mb-12">
            {t('about.advantages.title')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {advantages.map((advantage) => {
              const Icon = advantage.icon;
              return (
                <Card
                  key={advantage.key}
                  className="bg-[#F8FAFC] border-0 shadow-none hover:shadow-md transition-shadow"
                >
                  <CardContent className={`p-8 text-center ${isRTL ? 'text-right' : 'text-left'}`}>
                    <div className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-center gap-4 mb-4`}>
                      <div className="w-12 h-12 rounded-xl bg-[#CA8A04]/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-[#CA8A04]" />
                      </div>
                      <h4 className="text-xl font-bold text-[#0F172A]">
                        {t(`about.advantages.${advantage.key}.title`)}
                      </h4>
                    </div>
                    <p className="text-[#334155]">
                      {t(`about.advantages.${advantage.key}.description`)}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

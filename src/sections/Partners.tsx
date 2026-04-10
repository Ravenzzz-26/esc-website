import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';

const partnerImages = [
  {
    key: 'helan',
    image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a782?w=800&q=80',
    alt: '燃气轮机'
  },
  {
    key: 'qiaolong',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80',
    alt: '大型布管车'
  },
  {
    key: 'yidian',
    image: 'https://images.unsplash.com/photo-1506947411487-a56738267384?w=800&q=80',
    alt: '无人机'
  },
];

export function Partners() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  return (
    <section className="py-24 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            {t('partners.title')}
          </h2>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            {t('partners.subtitle')}
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {partnerImages.map((partner) => (
            <Card
              key={partner.key}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 overflow-hidden"
            >
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={partner.image}
                  alt={partner.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-transparent" />
              </div>
              <CardContent className={`p-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                <h3 className="text-xl font-bold text-white mb-2">
                  {t(`partners.${partner.key}.name`)}
                </h3>
                <p className="text-[#CA8A04] font-medium mb-3">
                  {t(`partners.${partner.key}.product`)}
                </p>
                <p className="text-white/60 text-sm leading-relaxed">
                  {t(`partners.${partner.key}.description`)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

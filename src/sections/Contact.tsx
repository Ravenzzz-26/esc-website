import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';

export function Contact() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const contactInfo = [
    { icon: MapPin, label: t('contact.info.address'), value: isRTL ? 'الصين' : '中国' },
    { icon: Phone, label: t('contact.info.phone'), value: '+86 XXX XXXX XXXX' },
    { icon: Mail, label: t('contact.info.email'), value: 'contact@escme.asia' },
  ];

  return (
    <section id="contact" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0F172A] mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-[#334155] max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="border-0 shadow-xl">
            <CardContent className="p-8">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <CheckCircle className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0F172A] mb-2">
                    {t('contact.form.success')}
                  </h3>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name">{t('contact.form.name')}</Label>
                      <Input
                        id="name"
                        placeholder={t('contact.form.name')}
                        className="h-12"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{t('contact.form.email')}</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder={t('contact.form.email')}
                        className="h-12"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">{t('contact.form.company')}</Label>
                    <Input
                      id="company"
                      placeholder={t('contact.form.company')}
                      className="h-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">{t('contact.form.message')}</Label>
                    <Textarea
                      id="message"
                      placeholder={t('contact.form.message')}
                      className="min-h-[150px] resize-none"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full h-12 bg-[#CA8A04] hover:bg-[#A16207] text-white text-lg rounded-full"
                  >
                    <Send className={`h-5 w-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                    {t('contact.form.submit')}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-[#0F172A] mb-6">
                {t('contact.info.title')}
              </h3>
              <div className="space-y-6">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`flex ${isRTL ? 'flex-row-reverse' : ''} items-center gap-4`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-[#CA8A04]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-[#CA8A04]" />
                      </div>
                      <div className={isRTL ? 'text-right' : 'text-left'}>
                        <div className="text-sm text-[#334155]">{item.label}</div>
                        <div className="text-lg font-medium text-[#0F172A]">{item.value}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="aspect-video rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#334155] flex items-center justify-center overflow-hidden">
              <div className="text-center p-8">
                <MapPin className="h-12 w-12 text-[#CA8A04] mx-auto mb-4" />
                <div className="text-white font-medium">
                  {isRTL ? 'المقر الرئيسي - الصين' : '总部 - 中国'}
                </div>
                <div className="text-white/60 text-sm mt-2">
                  {isRTL ? 'خدماتنا تغطي منطقة الشرق الأوسط بأكملها' : '服务覆盖整个中东地区'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

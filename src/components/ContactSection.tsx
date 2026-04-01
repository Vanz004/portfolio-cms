import { Mail, Linkedin, Twitter, Github, Phone, Globe } from 'lucide-react';
import { useHomeContent, useCTAButtons } from '../hooks/useContent';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ContactSection({ compact = false }: { compact?: boolean }) {
  const content = useHomeContent();
  const ctaButtons = useCTAButtons();

  const { elementRef: headerRef, isVisible: headerVisible } = useScrollReveal(0);
  const { elementRef: primaryRef, isVisible: primaryVisible } = useScrollReveal(200);
  const { elementRef: socialRef, isVisible: socialVisible } = useScrollReveal(400);

  const iconMap = {
    Mail,
    Linkedin,
    Twitter,
    Github,
    Phone,
    Globe,
  };

  const primaryButtons = ctaButtons.filter(btn => btn.type === 'primary');
  const socialButtons = ctaButtons.filter(btn => btn.type === 'social');

  if (compact) {
    return (
      <section className="py-16 px-6 bg-black text-white relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl uppercase tracking-tight mb-6">
              Let's Connect
            </h2>
            <div className="w-20 h-1 bg-white mx-auto mb-6"></div>
            <p className="text-lg font-light opacity-90">
              {content.contactMessage}
            </p>
          </div>
          
          {primaryButtons.length > 0 && (
            <div className="flex justify-center gap-6 mb-8 flex-wrap">
              {primaryButtons.map((button) => {
                const Icon = iconMap[button.icon];
                return (
                  <a 
                    key={button.id}
                    href={button.url} 
                    className="flex items-center gap-3 px-6 py-3 bg-white text-black uppercase tracking-wide hover:bg-gray-200 transition-colors text-sm"
                  >
                    <Icon className="w-4 h-4" />
                    {button.label}
                  </a>
                );
              })}
            </div>
          )}
          
          {socialButtons.length > 0 && (
            <div className="flex justify-center gap-5 mb-12 flex-wrap">
              {socialButtons.map((button) => {
                const Icon = iconMap[button.icon];
                return (
                  <a 
                    key={button.id}
                    href={button.url} 
                    className="w-12 h-12 flex items-center justify-center border-2 border-white hover:bg-white hover:text-black transition-colors"
                    aria-label={button.label}
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          )}

          {/* Copyright text at bottom left */}
          <div className="absolute bottom-6 left-6">
            <p className="text-white uppercase tracking-wide text-xs opacity-70">
              © [Year] [Your Name]. All rights reserved.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-32 pb-8 px-6 bg-black text-white relative">
      <div className="max-w-4xl mx-auto">
        <div 
          ref={headerRef}
          className="text-center mb-16 transition-all duration-1000 ease-in-out"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? 'translateY(0)' : 'translateY(30px)',
          }}
        >
          <h2 className="text-5xl md:text-6xl uppercase tracking-tight mb-8">
            Let's Connect
          </h2>
          <div className="w-20 h-1 bg-white mx-auto mb-8"></div>
          <p className="text-xl md:text-2xl font-light opacity-90">
            {content.contactMessage}
          </p>
        </div>
        
        {primaryButtons.length > 0 && (
          <div 
            ref={primaryRef}
            className="flex justify-center gap-8 mb-16 flex-wrap transition-all duration-1000 ease-in-out"
            style={{
              opacity: primaryVisible ? 1 : 0,
              transform: primaryVisible ? 'translateY(0)' : 'translateY(25px)',
            }}
          >
            {primaryButtons.map((button) => {
              const Icon = iconMap[button.icon];
              return (
                <a 
                  key={button.id}
                  href={button.url} 
                  className="flex items-center gap-3 px-8 py-4 bg-white text-black uppercase tracking-wide hover:bg-gray-200 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                  {button.label}
                </a>
              );
            })}
          </div>
        )}
        
        {socialButtons.length > 0 && (
          <div 
            ref={socialRef}
            className="flex justify-center gap-6 mb-10 flex-wrap transition-all duration-1000 ease-in-out"
            style={{
              opacity: socialVisible ? 1 : 0,
              transform: socialVisible ? 'translateY(0)' : 'translateY(20px)',
            }}
          >
            {socialButtons.map((button) => {
              const Icon = iconMap[button.icon];
              return (
                <a 
                  key={button.id}
                  href={button.url} 
                  className="w-14 h-14 flex items-center justify-center border-2 border-white hover:bg-white hover:text-black transition-colors"
                  aria-label={button.label}
                >
                  <Icon className="w-6 h-6" />
                </a>
              );
            })}
          </div>
        )}

        {/* Copyright text at bottom left */}
        <div className="pt-6">
          <p className="text-white uppercase tracking-wide text-sm opacity-70">
            © [Year] [Your Name]. All rights reserved.
          </p>
        </div>
      </div>
    </section>
  );
}
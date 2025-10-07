import { Sprout, Phone, Mail, MapPin, Facebook, Youtube, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate, useLocation } from "react-router-dom";

export const Footer = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if we're on the terms page
  const isTermsPage = location.pathname === '/terms';
  
  const quickLinks = [
    { name: t('navigation.home'), href: "#home", isRoute: false },
    { name: t('navigation.about'), href: "#about", isRoute: false },
    { name: t('navigation.services'), href: "#services", isRoute: false },
    { name: t('navigation.howItWorks'), href: "#how-it-works", isRoute: false },
    { name: t('navigation.terms'), href: "/terms", isRoute: true }
  ];

  const services = Array.isArray(t('footer.services')) ? t('footer.services') : [
    "Satellite Crop Monitoring",
    "WhatsApp Advisory", 
    "Field Visits",
    "Pest & Disease Alerts",
    "Multilingual Support"
  ];

  const handleLinkClick = (link: { href: string; isRoute: boolean }) => {
    if (link.isRoute) {
      navigate(link.href);
    } else {
      // If we're on the terms page and trying to navigate to a section, go to home first
      if (isTermsPage) {
        navigate('/' + link.href);
      } else {
        scrollToSection(link.href);
      }
    }
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <button
                onClick={() => navigate('/')}
                className="hover:opacity-80 transition-opacity"
              >
                <img 
                  src="/SIDRA_LOGO.png" 
                  alt="SiDRA Hub Logo" 
                  className="h-15 w-15 bg-white rounded-lg" 
                />
              </button>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              {t('footer.description')}
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Youtube className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                <MessageSquare className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => handleLinkClick(link)}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.services')}</h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index} className="text-primary-foreground/80 text-sm">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('footer.contact')}</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary-foreground/80" />
                <span className="text-sm text-primary-foreground/80">8610128910</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-primary-foreground/80" />
                <span className="text-sm text-primary-foreground/80">acic@ksrct.ac.in</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-primary-foreground/80 mt-0.5" />
                <div className="text-sm text-primary-foreground/80">
                  <p>K.S.Rangasamy College of Technology</p>
                  <p>KSR Kalvi Nagar, Tiruchengode</p>
                  <p>Namakkal, Tamil Nadu</p>
                </div>
              </div>
            </div>
          </div>
          {/* Inaiyam Innovations Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img 
                src="/INAIYAM_LOGO.png" 
                alt="Inaiyam Innovations Logo" 
                className="h-15 w-15 bg-white rounded-lg p-2" 
              />
            </div>
            <p className="text-primary-foreground/80 text-sm">
              {t('footer.inaiyam.description')} <br /> <span className="font-semibold">{t('footer.inaiyam.tagline')}</span>
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-primary-foreground/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-primary-foreground/80">
              {t('footer.copyright')}
            </div>
            <div className="text-sm text-primary-foreground/80">
              {t('footer.tagline')}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
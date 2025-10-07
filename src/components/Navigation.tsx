import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Sprout, Phone, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate, useLocation } from "react-router-dom";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  // Check if we're on the home page
  const isHomePage = location.pathname === '/';

  const navItems = [
    { name: t('navigation.home'), href: isHomePage ? "#home" : "/", isRoute: !isHomePage },
    { name: t('navigation.about'), href: isHomePage ? "#about" : "/#about", isRoute: !isHomePage },
    { name: t('navigation.services'), href: isHomePage ? "#services" : "/#services", isRoute: !isHomePage },
    { name: t('navigation.howItWorks'), href: isHomePage ? "#how-it-works" : "/#how-it-works", isRoute: !isHomePage },
    { name: t('navigation.benefits'), href: isHomePage ? "#benefits" : "/#benefits", isRoute: !isHomePage },
    { name: t('navigation.visitors'), href: isHomePage ? "#visitors" : "/#visitors", isRoute: !isHomePage },
    { name: t('navigation.contact'), href: isHomePage ? "#contact" : "/#contact", isRoute: !isHomePage },
    { name: t('navigation.terms'), href: "/terms", isRoute: true },
  ];

  const handleNavClick = (item: { href: string; isRoute: boolean; name: string }) => {
    if (item.isRoute) {
      // If it's a route, navigate directly
      navigate(item.href);
    } else if (isHomePage) {
      // If we're on home page, scroll to section
      scrollToSection(item.href);
    } else {
      // If we're not on home page but trying to go to a home section,
      // navigate to home first then scroll to section
      navigate('/');
      // Small delay to ensure page loads before scrolling
      setTimeout(() => {
        scrollToSection(item.href);
      }, 100);
    }
    setIsOpen(false);
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-soft">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => navigate('/')}
              className="hover:opacity-80 transition-opacity"
            >
              <img 
                src="/SIDRA_LOGO.png" 
                alt="SiDRA Hub Logo" 
                className="h-10 w-auto"
              />
            </button>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Button
                key={item.name}
                variant="ghost"
                onClick={() => handleNavClick(item)}
                className="text-foreground hover:text-primary hover:bg-accent/50"
              >
                {item.name}
              </Button>
            ))}
          </div>

          {/* Contact Info */}
          <div className="hidden lg:flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Phone className="h-4 w-4" />
              <span>8610128910</span>
            </div>
            <div className="flex items-center space-x-1">
              <Mail className="h-4 w-4" />
              <span>acic@ksrct.ac.in</span>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className={cn(
          "md:hidden transition-all duration-300 overflow-hidden",
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}>
          <div className="py-4 space-y-2">
            {navItems.map((item) => (
              <Button
                key={item.name}
                variant="ghost"
                onClick={() => handleNavClick(item)}
                className="w-full justify-start text-foreground hover:text-primary hover:bg-accent/50"
              >
                {item.name}
              </Button>
            ))}
            <div className="pt-4 border-t border-border space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>8610128910</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>acic@ksrct.ac.in</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};
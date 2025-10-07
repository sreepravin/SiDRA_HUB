import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageSquare,
  Facebook,
  Youtube,
  Send,
  Building
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

export const ContactSection = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    fieldSize: "",
    location: "",
    message: ""
  });

  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    toast({
      title: t('contact.success.title'),
      description: t('contact.success.description'),
    });
    setFormData({
      name: "",
      phone: "",
      email: "",
      fieldSize: "",
      location: "",
      message: ""
    });
  };

  const handleWhatsApp = () => {
    const message = "Hello! I'm interested in SiDRA Hub services. Please provide more information.";
    window.open(`https://wa.me/918610128910?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t('contact.title')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8 animate-slide-up">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-6">{t('contact.getInTouch.title')}</h3>
              <p className="text-muted-foreground mb-8">
                {t('contact.getInTouch.description')}
              </p>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              <Card className="hover:shadow-medium transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-gradient-primary/10 p-3 rounded-lg">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{t('contact.contactInfo.phone.title')}</h4>
                      <p className="text-muted-foreground">{t('contact.contactInfo.phone.number')}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleWhatsApp}
                        className="p-0 h-auto text-primary hover:text-primary/80"
                      >
                        {t('contact.contactInfo.phone.action')}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-medium transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-accent/20 p-3 rounded-lg">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{t('contact.contactInfo.email.title')}</h4>
                      <p className="text-muted-foreground">{t('contact.contactInfo.email.address')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-medium transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-wheat-gold/20 p-3 rounded-lg">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{t('contact.contactInfo.address.title')}</h4>
                      <p className="text-muted-foreground">
                        {Array.isArray(t('contact.contactInfo.address.details')) ? t('contact.contactInfo.address.details').map((line, index) => (
                          <span key={index}>
                            {line}{index < t('contact.contactInfo.address.details').length - 1 && <br />}
                          </span>
                        )) : (
                          <span>KSR College of Technology, Tiruchengode, Tamil Nadu, India</span>
                        )}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-medium transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-sky-blue/20 p-3 rounded-lg">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{t('contact.contactInfo.workingHours.title')}</h4>
                      <p className="text-muted-foreground">
                        {Array.isArray(t('contact.contactInfo.workingHours.details')) ? t('contact.contactInfo.workingHours.details').map((line, index) => (
                          <span key={index}>
                            {line}{index < t('contact.contactInfo.workingHours.details').length - 1 && <br />}
                          </span>
                        )) : (
                          <span>Monday - Friday: 9:00 AM - 6:00 PM<br />Saturday: 9:00 AM - 1:00 PM</span>
                        )}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Social Media */}
            <div className="bg-muted/30 p-6 rounded-lg">
              <h4 className="font-semibold text-foreground mb-4">{t('contact.socialMedia.title')}</h4>
              <div className="flex space-x-4">
                <Button variant="outline" size="icon">
                  <Facebook className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="icon">
                  <Youtube className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="icon">
                  <MessageSquare className="h-5 w-5" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                {t('contact.socialMedia.description')}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-scale-in">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground flex items-center space-x-2">
                  <Building className="h-6 w-6 text-primary" />
                  <span>{t('contact.form.title')}</span>
                </CardTitle>
                <p className="text-muted-foreground">
                  {t('contact.form.description')}
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        {t('contact.form.fields.fullName.label')}
                      </label>
                      <Input
                        type="text"
                        placeholder={t('contact.form.fields.fullName.placeholder')}
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        {t('contact.form.fields.phone.label')}
                      </label>
                      <Input
                        type="tel"
                        placeholder={t('contact.form.fields.phone.placeholder')}
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      {t('contact.form.fields.email.label')}
                    </label>
                    <Input
                      type="email"
                      placeholder={t('contact.form.fields.email.placeholder')}
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        {t('contact.form.fields.fieldSize.label')}
                      </label>
                      <Input
                        type="text"
                        placeholder={t('contact.form.fields.fieldSize.placeholder')}
                        value={formData.fieldSize}
                        onChange={(e) => setFormData({...formData, fieldSize: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">
                        {t('contact.form.fields.location.label')}
                      </label>
                      <Input
                        type="text"
                        placeholder={t('contact.form.fields.location.placeholder')}
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-foreground mb-2 block">
                      {t('contact.form.fields.message.label')}
                    </label>
                    <Textarea
                      placeholder={t('contact.form.fields.message.placeholder')}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      rows={4}
                    />
                  </div>

                  <Button type="submit" variant="farmer" size="xl" className="w-full group">
                    {t('contact.form.submit')}
                    <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    {t('contact.form.privacy')}
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
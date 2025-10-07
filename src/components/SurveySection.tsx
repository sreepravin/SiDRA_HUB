import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Users, TrendingUp, Star, Award, Target, LucideIcon } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import agricultureTech from "@/assets/agriculture-tech.jpg";
import farmerSmartphone from "@/assets/farmer-smartphone.jpg";
import aerialCrops from "@/assets/aerial-crops.jpg";

interface SurveyStat {
  icon: LucideIcon;
  metric: string;
  label: string;
  description: string;
}

interface Testimonial {
  name: string;
  location: string;
  crop: string;
  feedback: string;
  image: string;
}

export const SurveySection = () => {
  const { t } = useLanguage();

  // Get survey stats from translation
  const surveyStatsData = t('survey.metrics');
  const surveyStats: SurveyStat[] = [
    {
      icon: Users,
      metric: surveyStatsData?.farmers?.value || "500+",
      label: surveyStatsData?.farmers?.title || "Farmers Served",
      description: surveyStatsData?.farmers?.description || "Active farmers using our platform"
    },
    {
      icon: TrendingUp,
      metric: surveyStatsData?.yield?.value || "35%",
      label: surveyStatsData?.yield?.title || "Yield Improvement",
      description: surveyStatsData?.yield?.description || "Average increase in crop yields"
    },
    {
      icon: Star,
      metric: surveyStatsData?.satisfaction?.value || "4.8/5",
      label: surveyStatsData?.satisfaction?.title || "Satisfaction Rate",
      description: surveyStatsData?.satisfaction?.description || "Based on farmer feedback"
    },
    {
      icon: Award,
      metric: surveyStatsData?.success?.value || "98%",
      label: surveyStatsData?.success?.title || "Success Rate",
      description: surveyStatsData?.success?.description || "Successful crop monitoring"
    }
  ];

  // Get testimonials from translation
  const testimonialsData = t('survey.testimonials');
  const testimonials: Testimonial[] = [
    {
      name: testimonialsData?.ravi?.name || "Ravi Kumar",
      location: testimonialsData?.ravi?.location || "Salem District",
      crop: testimonialsData?.ravi?.crop || "Rice",
      feedback: testimonialsData?.ravi?.feedback || "SiDRA Hub helped me increase my rice yield by 40%. The WhatsApp alerts saved my crop from pest attack!",
      image: farmerSmartphone
    },
    {
      name: testimonialsData?.meera?.name || "Meera Devi",
      location: testimonialsData?.meera?.location || "Namakkal District", 
      crop: testimonialsData?.meera?.crop || "Cotton",
      feedback: testimonialsData?.meera?.feedback || "Getting satellite reports in Tamil made it so easy to understand. My cotton quality improved significantly.",
      image: aerialCrops
    }
  ];

  // Get benefits from translation
  const benefitsData = t('survey.benefits');
  const benefits = Array.isArray(benefitsData?.items) ? benefitsData.items : [
    "Early pest and disease detection",
    "Water management optimization", 
    "Fertilizer usage guidance",
    "Weather-based advisories",
    "Market price information",
    "Government scheme updates"
  ];

  return (
    <section id="survey" className="py-20 bg-gradient-to-b from-background to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            <Target className="h-4 w-4 mr-2" />
            {t('survey.title')}
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t('survey.subtitle')}
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('survey.description')}
          </p>
        </div>

        {/* Technology Showcase */}
        <div className="mb-16">
          <img 
            src={agricultureTech} 
            alt="Agricultural Technology"
            className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-strong"
          />
        </div>

        {/* Survey Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {surveyStats.map((stat, index) => (
            <Card key={index} className="p-6 text-center hover:shadow-medium transition-shadow">
              <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{stat.metric}</div>
              <div className="font-semibold text-foreground mb-2">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.description}</div>
            </Card>
          ))}
        </div>

        {/* Farmer Testimonials */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">{t('survey.testimonials.title')}</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-medium transition-shadow">
                <div className="flex items-start space-x-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <Badge variant="secondary">{testimonial.crop}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{testimonial.location}</p>
                    <p className="text-muted-foreground italic">"{testimonial.feedback}"</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Key Benefits */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">{t('survey.benefits.title')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3 p-4 bg-card rounded-lg border border-border">
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <span className="text-foreground">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="bg-gradient-primary rounded-2xl p-8 text-primary-foreground">
            <h3 className="text-2xl font-bold mb-4">{t('survey.cta.title')}</h3>
            <p className="text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
              {t('survey.cta.description')}
            </p>
            <Button 
              variant="secondary" 
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              {t('survey.cta.button')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
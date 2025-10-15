"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import TypingAnimation from "@/components/magicui/typing-animation";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { 
  ArrowLeft,
  Check,
  X,
  Star,
  User,
  Zap,
  Shield,
  Users,
  BarChart3,
  Cloud,
  Headphones,
  Smartphone,
  Globe,
  Database,
  Lock,
  Palette,
  Code,
  MessageCircle,
  Mail,
  Phone,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Gift,
  TrendingUp
} from "lucide-react";

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("pro");
  const [expandedFaq, setExpandedFaq] = useState({});

  const plans = [
    {
      id: "free",
      name: "Free",
      description: "Perfect for individuals getting started",
      price: { monthly: 0, annual: 0 },
      badge: null,
      popular: false,
      features: [
        { name: "Up to 3 projects", included: true },
        { name: "5GB storage", included: true },
        { name: "Basic analytics", included: true },
        { name: "Community support", included: true },
        { name: "Mobile app access", included: true },
        { name: "Email support", included: false },
        { name: "Priority support", included: false },
        { name: "Advanced analytics", included: false },
        { name: "Team collaboration", included: false },
        { name: "Custom integrations", included: false },
        { name: "API access", included: false },
        { name: "White-label options", included: false }
      ],
      cta: "Get Started",
      color: "border-muted"
    },
    {
      id: "pro",
      name: "Pro",
      description: "Best for professionals and small teams",
      price: { monthly: 29, annual: 24 },
      badge: "Most Popular",
      popular: true,
      features: [
        { name: "Unlimited projects", included: true },
        { name: "100GB storage", included: true },
        { name: "Advanced analytics", included: true },
        { name: "Email support", included: true },
        { name: "Mobile app access", included: true },
        { name: "Team collaboration (up to 5)", included: true },
        { name: "API access", included: true },
        { name: "Priority support", included: false },
        { name: "Custom integrations", included: false },
        { name: "White-label options", included: false },
        { name: "Dedicated account manager", included: false },
        { name: "Custom contracts", included: false }
      ],
      cta: "Start Pro Trial",
      color: "border-primary shadow-lg"
    },
    {
      id: "enterprise",
      name: "Enterprise",
      description: "For large organizations with advanced needs",
      price: { monthly: 99, annual: 79 },
      badge: "Best Value",
      popular: false,
      features: [
        { name: "Unlimited projects", included: true },
        { name: "1TB storage", included: true },
        { name: "Advanced analytics", included: true },
        { name: "Priority support", included: true },
        { name: "Mobile app access", included: true },
        { name: "Unlimited team members", included: true },
        { name: "API access", included: true },
        { name: "Custom integrations", included: true },
        { name: "White-label options", included: true },
        { name: "Dedicated account manager", included: true },
        { name: "Custom contracts", included: true },
        { name: "On-premise deployment", included: true }
      ],
      cta: "Contact Sales",
      color: "border-purple-500"
    }
  ];

  const features = [
    {
      category: "Core Features",
      items: [
        { name: "Projects", free: "3", pro: "Unlimited", enterprise: "Unlimited" },
        { name: "Storage", free: "5GB", pro: "100GB", enterprise: "1TB" },
        { name: "Team Members", free: "1", pro: "5", enterprise: "Unlimited" },
        { name: "Analytics", free: "Basic", pro: "Advanced", enterprise: "Advanced" },
        { name: "API Requests", free: "1,000/mo", pro: "50,000/mo", enterprise: "Unlimited" }
      ]
    },
    {
      category: "Support & Security",
      items: [
        { name: "Support", free: "Community", pro: "Email", enterprise: "Priority + Phone" },
        { name: "SLA", free: "None", pro: "99.5%", enterprise: "99.9%" },
        { name: "SSO", free: "✗", pro: "✗", enterprise: "✓" },
        { name: "2FA", free: "✓", pro: "✓", enterprise: "✓" },
        { name: "Audit Logs", free: "✗", pro: "Basic", enterprise: "Advanced" }
      ]
    },
    {
      category: "Integrations",
      items: [
        { name: "Webhooks", free: "✗", pro: "✓", enterprise: "✓" },
        { name: "Third-party Apps", free: "5", pro: "50", enterprise: "Unlimited" },
        { name: "Custom Integrations", free: "✗", pro: "✗", enterprise: "✓" },
        { name: "White-label", free: "✗", pro: "✗", enterprise: "✓" },
        { name: "On-premise", free: "✗", pro: "✗", enterprise: "✓" }
      ]
    }
  ];

  const faqs = [
    {
      question: "Can I change my plan at any time?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes will be prorated and reflected in your next billing cycle."
    },
    {
      question: "Is there a free trial for paid plans?",
      answer: "Yes, we offer a 14-day free trial for both Pro and Enterprise plans. No credit card required to start."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers for Enterprise customers."
    },
    {
      question: "Can I cancel my subscription anytime?",
      answer: "Absolutely! You can cancel your subscription at any time from your account settings. You'll continue to have access until the end of your billing period."
    },
    {
      question: "Do you offer discounts for nonprofits or students?",
      answer: "Yes, we offer special pricing for qualified nonprofits, educational institutions, and students. Contact our sales team for more information."
    },
    {
      question: "Is my data secure and backed up?",
      answer: "Yes, we use enterprise-grade security with 256-bit SSL encryption and perform daily backups. Your data is stored in secure, redundant data centers."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Product Manager at TechCorp",
      avatar: "/avatars/sarah.jpg",
      content: "This platform has transformed how we manage our projects. The Pro plan gives us everything we need at an amazing price.",
      rating: 5
    },
    {
      name: "Michael Chen",
      role: "Startup Founder",
      avatar: "/avatars/michael.jpg",
      content: "Started with the free plan and quickly upgraded to Pro. The features and support are exceptional for the price point.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "IT Director at GlobalTech",
      avatar: "/avatars/emily.jpg",
      content: "Enterprise plan provides everything our large team needs. The dedicated support and custom integrations are game-changers.",
      rating: 5
    }
  ];

  const getPrice = (plan) => {
    const price = isAnnual ? plan.price.annual : plan.price.monthly;
    return price;
  };

  const getSavings = (plan) => {
    if (plan.price.monthly === 0) return 0;
    const monthlyCost = plan.price.monthly * 12;
    const annualCost = plan.price.annual * 12;
    const savings = monthlyCost - annualCost;
    return Math.round((savings / monthlyCost) * 100);
  };

  const toggleFaq = (index) => {
    setExpandedFaq(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center">
          <Link href="/dashboard/others">
            <Button variant="ghost" size="icon" className="mr-4">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <TypingAnimation 
            text="Choose Your Plan" 
            className="text-4xl font-bold tracking-tight"
            duration={80}
          />
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Select the perfect plan for your needs. Start with our free tier and upgrade as you grow.
        </p>

        {/* Annual/Monthly Toggle */}
        <div className="flex items-center justify-center space-x-4 mt-6">
          <span className={`text-sm ${!isAnnual ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
            Monthly
          </span>
          <Switch
            checked={isAnnual}
            onCheckedChange={setIsAnnual}
            className="data-[state=checked]:bg-primary"
          />
          <span className={`text-sm ${isAnnual ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
            Annual
          </span>
          <Badge variant="secondary" className="ml-2">
            Save up to 30%
          </Badge>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="grid gap-8 lg:grid-cols-3 max-w-7xl mx-auto">
        {plans.map((plan) => (
          <Card key={plan.id} className={`relative ${plan.color} ${plan.popular ? 'scale-105' : ''}`}>
            {plan.badge && (
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground px-3 py-1">
                  {plan.badge}
                </Badge>
              </div>
            )}
            
            <CardHeader className="text-center pb-8">
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription className="text-base">{plan.description}</CardDescription>
              
              <div className="mt-4">
                <div className="flex items-baseline justify-center">
                  <span className="text-5xl font-bold">${getPrice(plan)}</span>
                  <span className="text-muted-foreground ml-1">
                    /{isAnnual ? 'mo' : 'mo'}
                  </span>
                </div>
                {isAnnual && plan.price.monthly > 0 && (
                  <div className="mt-2">
                    <span className="text-sm text-muted-foreground line-through">
                      ${plan.price.monthly}/mo
                    </span>
                    <Badge variant="secondary" className="ml-2">
                      Save {getSavings(plan)}%
                    </Badge>
                  </div>
                )}
                {isAnnual && plan.price.annual > 0 && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Billed annually (${plan.price.annual * 12}/year)
                  </p>
                )}
              </div>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="space-y-3">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    {feature.included ? (
                      <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                    ) : (
                      <X className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    )}
                    <span className={`text-sm ${feature.included ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="pt-6">
                {plan.id === "pro" ? (
                  <ShimmerButton className="w-full">
                    {plan.cta}
                  </ShimmerButton>
                ) : (
                  <Button 
                    className="w-full" 
                    variant={plan.id === "free" ? "outline" : "default"}
                  >
                    {plan.cta}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Feature Comparison Table */}
      <div className="max-w-6xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Detailed Feature Comparison</CardTitle>
            <CardDescription>
              Compare all features across our plans to find the best fit
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {features.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <h3 className="font-semibold text-lg mb-4 flex items-center">
                    {category.category}
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-3 font-medium">Feature</th>
                          <th className="text-center p-3 font-medium">Free</th>
                          <th className="text-center p-3 font-medium">Pro</th>
                          <th className="text-center p-3 font-medium">Enterprise</th>
                        </tr>
                      </thead>
                      <tbody>
                        {category.items.map((item, itemIndex) => (
                          <tr key={itemIndex} className="border-b border-muted">
                            <td className="p-3">{item.name}</td>
                            <td className="p-3 text-center">{item.free}</td>
                            <td className="p-3 text-center font-medium">{item.pro}</td>
                            <td className="p-3 text-center">{item.enterprise}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customer Testimonials */}
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-muted-foreground">
            Join thousands of satisfied customers who trust our platform
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  &apos;{testimonial.content}&rsquo;
                </p>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                    <User className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Frequently Asked Questions</CardTitle>
            <CardDescription>
              Find answers to common questions about our pricing and plans
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border rounded-lg">
                  <Button
                    variant="ghost"
                    className="w-full justify-between p-4 h-auto text-left"
                    onClick={() => toggleFaq(index)}
                  >
                    <span className="font-medium">{faq.question}</span>
                    {expandedFaq[index] ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </Button>
                  {expandedFaq[index] && (
                    <div className="px-4 pb-4 text-sm text-muted-foreground">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* CTA Section */}
      <div className="text-center py-16 bg-gradient-to-br from-primary/5 to-primary/10 rounded-2xl">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Join thousands of teams already using our platform. Start your free trial today and see the difference.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <ShimmerButton size="lg">
            Start Free Trial
          </ShimmerButton>
          <Button variant="outline" size="lg">
            <MessageCircle className="h-4 w-4 mr-2" />
            Talk to Sales
          </Button>
        </div>
        <p className="text-sm text-muted-foreground mt-4">
          No credit card required • Cancel anytime • 14-day free trial
        </p>
      </div>
    </div>
  );
}

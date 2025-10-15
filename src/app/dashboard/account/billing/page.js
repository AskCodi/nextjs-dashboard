import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import { 
  CreditCard, 
  Check, 
  Crown, 
  Zap, 
  Star, 
  Calendar,
  Download,
  AlertCircle
} from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "month",
    description: "Perfect for getting started",
    features: [
      "Up to 3 projects",
      "Basic analytics",
      "Community support",
      "2GB storage"
    ],
    current: false,
    popular: false
  },
  {
    name: "Pro",
    price: "$29",
    period: "month",
    description: "Best for growing businesses",
    features: [
      "Unlimited projects",
      "Advanced analytics",
      "Priority support",
      "50GB storage",
      "Team collaboration",
      "Custom integrations"
    ],
    current: true,
    popular: true
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "month",
    description: "For large organizations",
    features: [
      "Everything in Pro",
      "Advanced security",
      "Dedicated support",
      "500GB storage",
      "SSO integration",
      "Custom contracts"
    ],
    current: false,
    popular: false
  }
];

const paymentMethods = [
  {
    id: 1,
    type: "Visa",
    last4: "4242",
    expiry: "12/26",
    isDefault: true
  },
  {
    id: 2,
    type: "Mastercard",
    last4: "5555",
    expiry: "08/25",
    isDefault: false
  }
];

export default function BillingPage() {
  return (
    <div className="space-y-6">
      <div>
        <TypingAnimation 
          text="Billing & Subscription" 
          className="text-3xl font-bold tracking-tight"
          duration={120}
        />
        <p className="text-muted-foreground mt-2">
          Manage your subscription, billing information, and payment methods.
        </p>
      </div>

      {/* Current Plan */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <Crown className="h-5 w-5 text-yellow-500" />
                <span>Current Plan</span>
              </CardTitle>
              <CardDescription>You are currently on the Pro plan</CardDescription>
            </div>
            <AnimatedGradientText>
              Active Subscription
            </AnimatedGradientText>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-6 border rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <h3 className="text-2xl font-bold">Pro Plan</h3>
                <Badge className="bg-blue-100 text-blue-800">Current</Badge>
              </div>
              <p className="text-muted-foreground">$29/month • Billed monthly</p>
              <p className="text-sm text-muted-foreground">
                Next billing date: December 15, 2024
              </p>
            </div>
            <div className="text-right space-y-2">
              <Button variant="outline">Change Plan</Button>
              <p className="text-sm text-muted-foreground">
                Cancel anytime
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Available Plans */}
      <Card>
        <CardHeader>
          <CardTitle>Available Plans</CardTitle>
          <CardDescription>
            Choose the plan that best fits your needs
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative p-6 border rounded-lg ${
                  plan.popular 
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20' 
                    : 'border-border'
                } ${plan.current ? 'ring-2 ring-green-500' : ''}`}
              >
                {plan.popular && (
                  <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-blue-500">
                    <Star className="h-3 w-3 mr-1" />
                    Most Popular
                  </Badge>
                )}
                {plan.current && (
                  <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-green-500">
                    <Check className="h-3 w-3 mr-1" />
                    Current Plan
                  </Badge>
                )}
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </div>
                  
                  <div className="flex items-baseline space-x-1">
                    <span className="text-3xl font-bold">{plan.price}</span>
                    <span className="text-muted-foreground">/{plan.period}</span>
                  </div>
                  
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm">
                        <Check className="h-4 w-4 text-green-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className="w-full" 
                    variant={plan.current ? "outline" : plan.popular ? "default" : "outline"}
                    disabled={plan.current}
                  >
                    {plan.current ? "Current Plan" : `Upgrade to ${plan.name}`}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="h-5 w-5" />
              <span>Payment Methods</span>
            </CardTitle>
            <CardDescription>
              Manage your saved payment methods
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {paymentMethods.map((method) => (
              <div key={method.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded flex items-center justify-center">
                    <CreditCard className="h-3 w-3 text-white" />
                  </div>
                  <div>
                    <p className="font-medium">{method.type} •••• {method.last4}</p>
                    <p className="text-sm text-muted-foreground">Expires {method.expiry}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {method.isDefault && (
                    <Badge variant="secondary">Default</Badge>
                  )}
                  <Button variant="ghost" size="sm">Edit</Button>
                </div>
              </div>
            ))}
            <ShimmerButton className="w-full">
              <CreditCard className="mr-2 h-4 w-4" />
              Add Payment Method
            </ShimmerButton>
          </CardContent>
        </Card>

        {/* Billing History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>Billing History</span>
            </CardTitle>
            <CardDescription>
              Your recent invoices and payments
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { date: "Nov 15, 2024", amount: "$29.00", status: "Paid" },
              { date: "Oct 15, 2024", amount: "$29.00", status: "Paid" },
              { date: "Sep 15, 2024", amount: "$29.00", status: "Paid" },
              { date: "Aug 15, 2024", amount: "$29.00", status: "Paid" }
            ].map((invoice, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                <div>
                  <p className="font-medium">{invoice.date}</p>
                  <p className="text-sm text-muted-foreground">Pro Plan</p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className="font-medium">{invoice.amount}</p>
                    <Badge className="bg-green-100 text-green-800">
                      {invoice.status}
                    </Badge>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Usage & Limits */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5" />
            <span>Usage & Limits</span>
          </CardTitle>
          <CardDescription>
            Monitor your plan usage and limits
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Projects</span>
                <span>12 / Unlimited</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full w-3/4"></div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Storage</span>
                <span>23.5GB / 50GB</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full w-1/2"></div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Team Members</span>
                <span>4 / Unlimited</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full w-1/4"></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

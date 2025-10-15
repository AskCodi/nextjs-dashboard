import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import {
  FileText,
  Download,
  Search,
  Filter,
  Calendar,
  DollarSign,
  Eye,
  Mail,
  AlertCircle
} from "lucide-react";

const invoices = [
  {
    id: "INV-2024-001",
    date: "2024-11-15",
    dueDate: "2024-12-15",
    amount: "$29.00",
    status: "Paid",
    description: "Pro Plan - Monthly Subscription",
    paymentMethod: "Visa •••• 4242"
  },
  {
    id: "INV-2024-002",
    date: "2024-10-15",
    dueDate: "2024-11-15",
    amount: "$29.00",
    status: "Paid",
    description: "Pro Plan - Monthly Subscription",
    paymentMethod: "Visa •••• 4242"
  },
  {
    id: "INV-2024-003",
    date: "2024-09-15",
    dueDate: "2024-10-15",
    amount: "$29.00",
    status: "Paid",
    description: "Pro Plan - Monthly Subscription",
    paymentMethod: "Visa •••• 4242"
  },
  {
    id: "INV-2024-004",
    date: "2024-08-15",
    dueDate: "2024-09-15",
    amount: "$29.00",
    status: "Paid",
    description: "Pro Plan - Monthly Subscription",
    paymentMethod: "Visa •••• 4242"
  },
  {
    id: "INV-2024-005",
    date: "2024-07-15",
    dueDate: "2024-08-15",
    amount: "$29.00",
    status: "Paid",
    description: "Pro Plan - Monthly Subscription",
    paymentMethod: "Visa •••• 4242"
  },
  {
    id: "INV-2024-006",
    date: "2024-12-15",
    dueDate: "2025-01-15",
    amount: "$29.00",
    status: "Pending",
    description: "Pro Plan - Monthly Subscription",
    paymentMethod: "Visa •••• 4242"
  }
];

const getStatusColor = (status) => {
  switch (status) {
    case "Paid":
      return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
    case "Pending":
      return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400";
    case "Overdue":
      return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
    case "Draft":
      return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400";
  }
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

const calculateTotal = () => {
  return invoices.reduce((total, invoice) => {
    return total + parseFloat(invoice.amount.replace('$', ''));
  }, 0).toFixed(2);
};

export default function InvoicesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <TypingAnimation 
            text="Invoices & Billing" 
            className="text-3xl font-bold tracking-tight"
            duration={120}
          />
          <p className="text-muted-foreground mt-2">
            View and manage your invoices and billing history.
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <AnimatedGradientText>
            💰 Total: ${calculateTotal()}
          </AnimatedGradientText>
          <ShimmerButton>
            <Download className="mr-2 h-4 w-4" />
            Download All
          </ShimmerButton>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invoices</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{invoices.length}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Paid Invoices</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {invoices.filter(inv => inv.status === 'Paid').length}
            </div>
            <p className="text-xs text-muted-foreground">
              ${invoices.filter(inv => inv.status === 'Paid')
                .reduce((sum, inv) => sum + parseFloat(inv.amount.replace('$', '')), 0)
                .toFixed(2)} total
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {invoices.filter(inv => inv.status === 'Pending').length}
            </div>
            <p className="text-xs text-muted-foreground">Awaiting payment</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">This Month</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$29.00</div>
            <p className="text-xs text-muted-foreground">November 2024</p>
          </CardContent>
        </Card>
      </div>

      {/* Invoices List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <FileText className="h-5 w-5" />
                <span>All Invoices</span>
              </CardTitle>
              <CardDescription>
                Complete list of your invoices with download options
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search and Filter */}
          <div className="flex items-center space-x-2 mb-6">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search invoices..." className="pl-8" />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" size="sm">
              <Calendar className="mr-2 h-4 w-4" />
              Date Range
            </Button>
          </div>

          {/* Invoices Table */}
          <div className="space-y-4">
            {invoices.map((invoice) => (
              <div key={invoice.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-medium leading-none">{invoice.id}</p>
                      <Badge className={getStatusColor(invoice.status)}>
                        {invoice.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{invoice.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                      <span>Issued: {formatDate(invoice.date)}</span>
                      <span>•</span>
                      <span>Due: {formatDate(invoice.dueDate)}</span>
                      <span>•</span>
                      <span>{invoice.paymentMethod}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right space-y-1">
                    <p className="text-lg font-semibold">{invoice.amount}</p>
                    {invoice.status === 'Pending' && (
                      <div className="flex items-center space-x-1 text-xs text-orange-600">
                        <AlertCircle className="h-3 w-3" />
                        <span>Payment due</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="sm" title="View Invoice">
                      <Eye className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Download PDF">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" title="Email Invoice">
                      <Mail className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              Showing {invoices.length} of {invoices.length} invoices
            </p>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm" disabled>
                Previous
              </Button>
              <Button variant="outline" size="sm" disabled>
                Next
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Payment Information */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Payment Information</CardTitle>
            <CardDescription>
              Your billing details and payment method
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm font-medium">Billing Address</p>
              <div className="text-sm text-muted-foreground">
                <p>John Doe</p>
                <p>123 Business Street</p>
                <p>San Francisco, CA 94102</p>
                <p>United States</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium">Payment Method</p>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <div className="w-8 h-5 bg-gradient-to-r from-blue-600 to-purple-600 rounded flex items-center justify-center">
                  <span className="text-white text-xs font-bold">V</span>
                </div>
                <span>Visa ending in 4242</span>
              </div>
            </div>
            <Button variant="outline" className="w-full">
              Update Payment Details
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Invoice Settings</CardTitle>
            <CardDescription>
              Customize your invoice preferences
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-medium">Email Invoices</p>
                <p className="text-xs text-muted-foreground">
                  Automatically email invoices when generated
                </p>
              </div>
              <Button variant="outline" size="sm">Enable</Button>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-medium">Auto-download</p>
                <p className="text-xs text-muted-foreground">
                  Automatically download paid invoices
                </p>
              </div>
              <Button variant="outline" size="sm">Enable</Button>
            </div>
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-sm font-medium">Payment Reminders</p>
                <p className="text-xs text-muted-foreground">
                  Send reminders for pending payments
                </p>
              </div>
              <Button variant="outline" size="sm">Enable</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import { 
  Search,
  Filter,
  Download,
  Eye,
  Mail,
  Printer,
  MoreHorizontal,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  DollarSign,
  User,
  MapPin,
  Calendar,
  CreditCard
} from "lucide-react";

// Mock orders data
const mockOrders = [
  {
    id: "ORD-001",
    customer: {
      name: "John Smith",
      email: "john.smith@email.com",
      phone: "+1 (555) 123-4567"
    },
    items: [
      { name: "Wireless Bluetooth Headphones", quantity: 1, price: 159.99 },
      { name: "USB-C Cable", quantity: 2, price: 15.99 }
    ],
    total: 191.97,
    status: "processing",
    paymentStatus: "paid",
    shippingAddress: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      zip: "10001",
      country: "USA"
    },
    orderDate: "2024-03-10",
    estimatedDelivery: "2024-03-15"
  },
  {
    id: "ORD-002",
    customer: {
      name: "Sarah Johnson",
      email: "sarah.j@email.com",
      phone: "+1 (555) 987-6543"
    },
    items: [
      { name: "Organic Cotton T-Shirt", quantity: 3, price: 29.99 }
    ],
    total: 89.97,
    status: "shipped",
    paymentStatus: "paid",
    shippingAddress: {
      street: "456 Oak Ave",
      city: "Los Angeles",
      state: "CA",
      zip: "90210",
      country: "USA"
    },
    orderDate: "2024-03-09",
    estimatedDelivery: "2024-03-13"
  },
  {
    id: "ORD-003",
    customer: {
      name: "Mike Chen",
      email: "m.chen@email.com",
      phone: "+1 (555) 456-7890"
    },
    items: [
      { name: "Smart Home Security Camera", quantity: 2, price: 129.99 },
      { name: "Professional Yoga Mat", quantity: 1, price: 69.99 }
    ],
    total: 329.97,
    status: "delivered",
    paymentStatus: "paid",
    shippingAddress: {
      street: "789 Pine St",
      city: "Chicago",
      state: "IL",
      zip: "60601",
      country: "USA"
    },
    orderDate: "2024-03-08",
    estimatedDelivery: "2024-03-12"
  },
  {
    id: "ORD-004",
    customer: {
      name: "Emily Davis",
      email: "emily.davis@email.com",
      phone: "+1 (555) 234-5678"
    },
    items: [
      { name: "Artisan Coffee Beans", quantity: 4, price: 24.99 }
    ],
    total: 99.96,
    status: "pending",
    paymentStatus: "pending",
    shippingAddress: {
      street: "321 Elm St",
      city: "Seattle",
      state: "WA",
      zip: "98101",
      country: "USA"
    },
    orderDate: "2024-03-11",
    estimatedDelivery: "2024-03-16"
  },
  {
    id: "ORD-005",
    customer: {
      name: "David Wilson",
      email: "d.wilson@email.com",
      phone: "+1 (555) 345-6789"
    },
    items: [
      { name: "Eco-Friendly Water Bottle", quantity: 1, price: 39.99 }
    ],
    total: 39.99,
    status: "cancelled",
    paymentStatus: "refunded",
    shippingAddress: {
      street: "654 Maple Dr",
      city: "Denver",
      state: "CO",
      zip: "80201",
      country: "USA"
    },
    orderDate: "2024-03-07",
    estimatedDelivery: null
  }
];

const statusOptions = ["All", "Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
const paymentStatusOptions = ["All", "Pending", "Paid", "Refunded"];

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedPaymentStatus, setSelectedPaymentStatus] = useState("All");
  const [selectedOrders, setSelectedOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isOrderDetailsOpen, setIsOrderDetailsOpen] = useState(false);

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = selectedStatus === "All" || 
                         order.status.toLowerCase() === selectedStatus.toLowerCase();
    const matchesPaymentStatus = selectedPaymentStatus === "All" || 
                               order.paymentStatus.toLowerCase() === selectedPaymentStatus.toLowerCase();
    
    return matchesSearch && matchesStatus && matchesPaymentStatus;
  });

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { variant: "outline", color: "text-yellow-600", icon: Clock },
      processing: { variant: "default", color: "text-blue-600", icon: Package },
      shipped: { variant: "secondary", color: "text-purple-600", icon: Truck },
      delivered: { variant: "default", color: "text-green-600", icon: CheckCircle },
      cancelled: { variant: "destructive", color: "text-red-600", icon: XCircle }
    };

    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className="capitalize">
        <Icon className="mr-1 h-3 w-3" />
        {status}
      </Badge>
    );
  };

  const getPaymentStatusBadge = (status) => {
    const statusConfig = {
      pending: { variant: "outline", color: "bg-yellow-500" },
      paid: { variant: "default", color: "bg-green-500" },
      refunded: { variant: "secondary", color: "bg-gray-500" }
    };

    const config = statusConfig[status] || statusConfig.pending;

    return (
      <Badge variant={config.variant} className={`${config.color} capitalize`}>
        {status}
      </Badge>
    );
  };

  const handleOrderSelect = (orderId) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) 
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleOrderClick = (order) => {
    setSelectedOrder(order);
    setIsOrderDetailsOpen(true);
  };

  const updateOrderStatus = (orderId, newStatus) => {
    // In a real app, this would make an API call
    console.log(`Updating order ${orderId} to ${newStatus}`);
    setIsOrderDetailsOpen(false);
  };

  const totalOrders = mockOrders.length;
  const pendingOrders = mockOrders.filter(o => o.status === "pending").length;
  const processingOrders = mockOrders.filter(o => o.status === "processing").length;
  const totalRevenue = mockOrders
    .filter(o => o.paymentStatus === "paid")
    .reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <TypingAnimation 
            text="Orders" 
            className="text-3xl font-bold tracking-tight"
            duration={120}
          />
          <p className="text-muted-foreground mt-2">
            Manage customer orders and fulfillment
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <AnimatedGradientText>
            📦 {totalOrders} Orders
          </AnimatedGradientText>
          <Button variant="outline" size="sm">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOrders}</div>
            <p className="text-xs text-muted-foreground">All time orders</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingOrders}</div>
            <p className="text-xs text-muted-foreground">Need attention</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing</CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{processingOrders}</div>
            <p className="text-xs text-muted-foreground">Being fulfilled</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">Paid orders</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col space-y-4 md:flex-row md:items-center md:space-y-0 md:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search orders by ID, customer name, or email..." 
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <select 
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {statusOptions.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              
              <select 
                value={selectedPaymentStatus}
                onChange={(e) => setSelectedPaymentStatus(e.target.value)}
                className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {paymentStatusOptions.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                More Filters
              </Button>
            </div>
          </div>

          {selectedOrders.length > 0 && (
            <div className="flex items-center justify-between mt-4 p-3 bg-muted rounded-lg">
              <span className="text-sm font-medium">
                {selectedOrders.length} order{selectedOrders.length !== 1 ? 's' : ''} selected
              </span>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Mail className="mr-2 h-3 w-3" />
                  Send Email
                </Button>
                <Button variant="outline" size="sm">
                  <Printer className="mr-2 h-3 w-3" />
                  Print Labels
                </Button>
                <Button variant="outline" size="sm">
                  <Package className="mr-2 h-3 w-3" />
                  Bulk Update
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Order List</CardTitle>
          <CardDescription>
            Click on any order to view details and manage fulfillment
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">
                  <input
                    type="checkbox"
                    checked={selectedOrders.length === filteredOrders.length}
                    onChange={() => {
                      if (selectedOrders.length === filteredOrders.length) {
                        setSelectedOrders([]);
                      } else {
                        setSelectedOrders(filteredOrders.map(o => o.id));
                      }
                    }}
                    className="h-4 w-4"
                  />
                </TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Items</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Payment</TableHead>
                <TableHead>Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow 
                  key={order.id} 
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => handleOrderClick(order)}
                >
                  <TableCell onClick={(e) => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedOrders.includes(order.id)}
                      onChange={() => handleOrderSelect(order.id)}
                      className="h-4 w-4"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{order.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{order.customer.name}</div>
                      <div className="text-sm text-muted-foreground">{order.customer.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">${order.total}</TableCell>
                  <TableCell>{getStatusBadge(order.status)}</TableCell>
                  <TableCell>{getPaymentStatusBadge(order.paymentStatus)}</TableCell>
                  <TableCell>{order.orderDate}</TableCell>
                  <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end space-x-2">
                      <Button variant="outline" size="icon" onClick={() => handleOrderClick(order)}>
                        <Eye className="h-3 w-3" />
                      </Button>
                      <Button variant="outline" size="icon">
                        <MoreHorizontal className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredOrders.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16">
              <Package className="h-16 w-16 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No orders found</h3>
              <p className="text-muted-foreground text-center mb-6">
                {searchQuery || selectedStatus !== "All" || selectedPaymentStatus !== "All" 
                  ? "Try adjusting your search criteria or filters"
                  : "Orders will appear here once customers start making purchases"
                }
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Order Details Drawer */}
      <Sheet open={isOrderDetailsOpen} onOpenChange={setIsOrderDetailsOpen}>
        <SheetContent className="w-[600px] sm:w-[700px] overflow-y-auto">
          {selectedOrder && (
            <>
              <SheetHeader>
                <SheetTitle className="flex items-center justify-between">
                  <span>Order {selectedOrder.id}</span>
                  {getStatusBadge(selectedOrder.status)}
                </SheetTitle>
                <SheetDescription>
                  Ordered on {selectedOrder.orderDate} • {selectedOrder.items.length} items
                </SheetDescription>
              </SheetHeader>

              <div className="space-y-6 mt-6">
                {/* Customer Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>Customer Information</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <span className="text-sm text-muted-foreground">Name</span>
                      <div className="font-medium">{selectedOrder.customer.name}</div>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Email</span>
                      <div className="font-medium">{selectedOrder.customer.email}</div>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Phone</span>
                      <div className="font-medium">{selectedOrder.customer.phone}</div>
                    </div>
                  </CardContent>
                </Card>

                {/* Order Items */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <Package className="h-4 w-4" />
                      <span>Order Items</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {selectedOrder.items.map((item, index) => (
                        <div key={index} className="flex items-center justify-between py-2 border-b last:border-b-0">
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-sm text-muted-foreground">Quantity: {item.quantity}</div>
                          </div>
                          <div className="font-medium">${(item.price * item.quantity).toFixed(2)}</div>
                        </div>
                      ))}
                      <Separator />
                      <div className="flex items-center justify-between font-semibold text-lg">
                        <span>Total</span>
                        <span>${selectedOrder.total}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Shipping Address */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>Shipping Address</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-1">
                      <div>{selectedOrder.shippingAddress.street}</div>
                      <div>
                        {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zip}
                      </div>
                      <div>{selectedOrder.shippingAddress.country}</div>
                    </div>
                  </CardContent>
                </Card>

                {/* Payment & Status */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <CreditCard className="h-4 w-4" />
                      <span>Payment & Status</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Payment Status</span>
                      {getPaymentStatusBadge(selectedOrder.paymentStatus)}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Order Status</span>
                      {getStatusBadge(selectedOrder.status)}
                    </div>
                    {selectedOrder.estimatedDelivery && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Estimated Delivery</span>
                        <span className="font-medium">{selectedOrder.estimatedDelivery}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Actions */}
                <div className="space-y-2">
                  <div className="text-sm font-medium mb-3">Update Order Status</div>
                  <div className="grid grid-cols-2 gap-2">
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => updateOrderStatus(selectedOrder.id, 'processing')}
                      disabled={selectedOrder.status === 'processing'}
                    >
                      Mark Processing
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => updateOrderStatus(selectedOrder.id, 'shipped')}
                      disabled={selectedOrder.status === 'shipped' || selectedOrder.status === 'delivered'}
                    >
                      Mark Shipped
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => updateOrderStatus(selectedOrder.id, 'delivered')}
                      disabled={selectedOrder.status === 'delivered'}
                    >
                      Mark Delivered
                    </Button>
                    <Button 
                      variant="destructive" 
                      size="sm"
                      onClick={() => updateOrderStatus(selectedOrder.id, 'cancelled')}
                      disabled={selectedOrder.status === 'delivered' || selectedOrder.status === 'cancelled'}
                    >
                      Cancel Order
                    </Button>
                  </div>
                  
                  <Separator />
                  
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Mail className="mr-2 h-3 w-3" />
                      Email Customer
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Printer className="mr-2 h-3 w-3" />
                      Print Invoice
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}

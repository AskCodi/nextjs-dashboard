"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import Link from "next/link";
import { 
  ArrowLeft,
  Edit,
  Copy,
  Eye,
  ExternalLink,
  Star,
  DollarSign,
  Package,
  TrendingUp,
  Users,
  Calendar,
  ShoppingCart,
  MoreHorizontal,
  Image as ImageIcon,
  AlertTriangle
} from "lucide-react";

// Mock product data
const mockProduct = {
  id: 1,
  name: "Wireless Bluetooth Headphones",
  shortDescription: "Premium noise-canceling headphones with 30-hour battery life",
  description: "Premium noise-canceling headphones with exceptional sound quality and 30-hour battery life. Features include active noise cancellation, premium drivers, comfortable over-ear design, and quick charge technology. Perfect for music lovers, professionals, and anyone who values audio quality.",
  price: 199.99,
  salePrice: 159.99,
  costPrice: 89.99,
  sku: "WBH-001",
  category: "Electronics",
  tags: ["headphones", "bluetooth", "wireless", "noise-canceling"],
  stock: 45,
  status: "active",
  featured: true,
  weight: "0.8 lbs",
  dimensions: "7.1 x 6.7 x 3.3 inches",
  createdAt: "2024-01-15",
  updatedAt: "2024-03-10",
  images: [
    { id: 1, url: "/api/placeholder/600/600", isMain: true },
    { id: 2, url: "/api/placeholder/600/600", isMain: false },
    { id: 3, url: "/api/placeholder/600/600", isMain: false },
  ],
  analytics: {
    totalViews: 2847,
    totalSales: 127,
    revenue: 20193,
    conversionRate: 4.5,
    averageRating: 4.8,
    totalReviews: 89,
    recentSales: [
      { date: "2024-03-10", quantity: 2, revenue: 318 },
      { date: "2024-03-09", quantity: 1, revenue: 159 },
      { date: "2024-03-08", quantity: 3, revenue: 477 },
      { date: "2024-03-07", quantity: 1, revenue: 159 },
      { date: "2024-03-06", quantity: 2, revenue: 318 },
    ]
  },
  reviews: [
    {
      id: 1,
      customer: "John D.",
      rating: 5,
      comment: "Amazing sound quality and battery life. Worth every penny!",
      date: "2024-03-08",
      verified: true
    },
    {
      id: 2,
      customer: "Sarah M.",
      rating: 4,
      comment: "Great headphones, very comfortable for long use.",
      date: "2024-03-05",
      verified: true
    },
    {
      id: 3,
      customer: "Mike R.",
      rating: 5,
      comment: "Best noise cancellation I've experienced. Highly recommended.",
      date: "2024-03-02",
      verified: false
    }
  ]
};

export default function ProductPage({ params }) {
  const [selectedImage, setSelectedImage] = useState(0);

  const getStatusBadge = () => {
    if (mockProduct.status === "draft") {
      return <Badge variant="outline">Draft</Badge>;
    }
    if (mockProduct.stock === 0) {
      return <Badge variant="destructive">Out of Stock</Badge>;
    }
    if (mockProduct.salePrice) {
      return <Badge className="bg-green-500">On Sale</Badge>;
    }
    return <Badge className="bg-blue-500">Active</Badge>;
  };

  const calculateProfitMargin = () => {
    const profit = mockProduct.price - mockProduct.costPrice;
    return ((profit / mockProduct.costPrice) * 100).toFixed(1);
  };

  const calculateDiscount = () => {
    if (!mockProduct.salePrice) return 0;
    return Math.round(((mockProduct.price - mockProduct.salePrice) / mockProduct.price) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link 
            href="/dashboard/ecommerce/products" 
            className="flex items-center text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Products
          </Link>
          <div>
            <TypingAnimation 
              text="Product Details" 
              className="text-3xl font-bold tracking-tight"
              duration={120}
            />
            <p className="text-muted-foreground mt-1">
              View and manage product information
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <AnimatedGradientText>
            📊 Analytics View
          </AnimatedGradientText>
          <Button variant="outline" size="sm">
            <ExternalLink className="mr-2 h-4 w-4" />
            View Live
          </Button>
          <Link href={`/dashboard/ecommerce/products/${params.id}/settings`}>
            <ShimmerButton size="sm">
              <Edit className="mr-2 h-4 w-4" />
              Edit Product
            </ShimmerButton>
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Product Information */}
        <div className="md:col-span-2 space-y-6">
          {/* Main Product Card */}
          <Card>
            <CardContent className="p-6">
              <div className="grid gap-6 md:grid-cols-2">
                {/* Product Images */}
                <div className="space-y-4">
                  <div className="aspect-square rounded-lg overflow-hidden border bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
                    <ImageIcon className="h-24 w-24 text-muted-foreground" />
                  </div>
                  
                  {/* Image Thumbnails */}
                  <div className="flex space-x-2">
                    {mockProduct.images.map((image, index) => (
                      <button
                        key={image.id}
                        onClick={() => setSelectedImage(index)}
                        className={`w-16 h-16 rounded-md border-2 overflow-hidden ${
                          selectedImage === index ? 'border-primary' : 'border-muted'
                        }`}
                      >
                        <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
                          <ImageIcon className="h-6 w-6 text-muted-foreground" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Product Details */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {getStatusBadge()}
                      {mockProduct.featured && (
                        <Badge className="bg-yellow-500">
                          <Star className="mr-1 h-3 w-3" />
                          Featured
                        </Badge>
                      )}
                    </div>
                    <Button variant="outline" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>

                  <div>
                    <h1 className="text-2xl font-bold mb-2">{mockProduct.name}</h1>
                    <p className="text-muted-foreground mb-4">{mockProduct.shortDescription}</p>
                  </div>

                  {/* Pricing */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      {mockProduct.salePrice ? (
                        <>
                          <span className="text-3xl font-bold text-green-600">
                            ${mockProduct.salePrice}
                          </span>
                          <span className="text-xl text-muted-foreground line-through">
                            ${mockProduct.price}
                          </span>
                          <Badge variant="destructive">
                            {calculateDiscount()}% OFF
                          </Badge>
                        </>
                      ) : (
                        <span className="text-3xl font-bold">${mockProduct.price}</span>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Cost: ${mockProduct.costPrice} • Margin: {calculateProfitMargin()}%
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                    <div>
                      <span className="text-sm text-muted-foreground">SKU</span>
                      <div className="font-medium">{mockProduct.sku}</div>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Category</span>
                      <div className="font-medium">{mockProduct.category}</div>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Stock</span>
                      <div className="font-medium">
                        {mockProduct.stock > 0 ? `${mockProduct.stock} units` : 'Out of stock'}
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Weight</span>
                      <div className="font-medium">{mockProduct.weight}</div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 pt-4 border-t">
                    {mockProduct.tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  {/* Quick Actions */}
                  <div className="flex space-x-2 pt-4 border-t">
                    <Button variant="outline" size="sm">
                      <Copy className="mr-2 h-3 w-3" />
                      Duplicate
                    </Button>
                    <Button variant="outline" size="sm">
                      <Eye className="mr-2 h-3 w-3" />
                      Preview
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Product Description */}
          <Card>
            <CardHeader>
              <CardTitle>Product Description</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">
                {mockProduct.description}
              </p>
              
              <div className="mt-6 grid grid-cols-2 gap-4 pt-6 border-t">
                <div>
                  <span className="text-sm text-muted-foreground">Dimensions</span>
                  <div className="font-medium">{mockProduct.dimensions}</div>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Last Updated</span>
                  <div className="font-medium">{mockProduct.updatedAt}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Reviews */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Customer Reviews</span>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="font-semibold">{mockProduct.analytics.averageRating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    ({mockProduct.analytics.totalReviews} reviews)
                  </span>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockProduct.reviews.slice(0, 3).map((review) => (
                  <div key={review.id} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <span className="font-medium">{review.customer}</span>
                        {review.verified && (
                          <Badge variant="outline" className="text-xs">Verified</Badge>
                        )}
                      </div>
                      <div className="flex items-center space-x-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < review.rating
                                ? 'text-yellow-500 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">{review.comment}</p>
                    <span className="text-xs text-muted-foreground">{review.date}</span>
                  </div>
                ))}
                
                <Button variant="outline" className="w-full">
                  View All Reviews ({mockProduct.analytics.totalReviews})
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Analytics Sidebar */}
        <div className="space-y-6">
          {/* Performance Overview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-4 w-4" />
                <span>Performance</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Total Views</span>
                  <span className="font-bold">{mockProduct.analytics.totalViews.toLocaleString()}</span>
                </div>
                <Progress value={75} className="h-2" />
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Conversion Rate</span>
                  <span className="font-bold">{mockProduct.analytics.conversionRate}%</span>
                </div>
                <Progress value={mockProduct.analytics.conversionRate * 20} className="h-2" />
              </div>

              <div className="pt-4 border-t space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4 text-green-600" />
                    <span className="text-sm">Total Revenue</span>
                  </div>
                  <span className="font-bold text-green-600">
                    ${mockProduct.analytics.revenue.toLocaleString()}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <ShoppingCart className="h-4 w-4 text-blue-600" />
                    <span className="text-sm">Units Sold</span>
                  </div>
                  <span className="font-bold">{mockProduct.analytics.totalSales}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Sales */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-4 w-4" />
                <span>Recent Sales</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockProduct.analytics.recentSales.map((sale, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium">{sale.date}</div>
                      <div className="text-xs text-muted-foreground">
                        {sale.quantity} unit{sale.quantity !== 1 ? 's' : ''}
                      </div>
                    </div>
                    <div className="text-sm font-bold text-green-600">
                      +${sale.revenue}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Stock Alert */}
          {mockProduct.stock < 10 && (
            <Card className="border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950/20">
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                    Low Stock Alert
                  </span>
                </div>
                <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                  Only {mockProduct.stock} units remaining. Consider restocking soon.
                </p>
                <Button size="sm" variant="outline" className="mt-3 w-full">
                  Update Inventory
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href={`/dashboard/ecommerce/products/${params.id}/settings`}>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Edit className="mr-2 h-3 w-3" />
                  Edit Product
                </Button>
              </Link>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Copy className="mr-2 h-3 w-3" />
                Duplicate Product
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Users className="mr-2 h-3 w-3" />
                View All Reviews
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <TrendingUp className="mr-2 h-3 w-3" />
                Detailed Analytics
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import Link from "next/link";
import { 
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Edit,
  Eye,
  Copy,
  Trash2,
  Package,
  DollarSign,
  Star,
  TrendingUp
} from "lucide-react";

// Mock product data
const mockProducts = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    shortDescription: "Premium noise-canceling headphones with 30-hour battery life",
    price: 199.99,
    salePrice: 159.99,
    image: "/api/placeholder/300/300",
    category: "Electronics",
    sku: "WBH-001",
    stock: 45,
    status: "active",
    featured: true,
    sales: 127,
    rating: 4.8
  },
  {
    id: 2,
    name: "Organic Cotton T-Shirt",
    shortDescription: "Comfortable and sustainable everyday wear",
    price: 29.99,
    salePrice: null,
    image: "/api/placeholder/300/300",
    category: "Clothing",
    sku: "OCT-002",
    stock: 0,
    status: "active",
    featured: false,
    sales: 89,
    rating: 4.6
  },
  {
    id: 3,
    name: "Smart Home Security Camera",
    shortDescription: "1080p HD camera with night vision and mobile app",
    price: 149.99,
    salePrice: 129.99,
    image: "/api/placeholder/300/300",
    category: "Electronics",
    sku: "SHSC-003",
    stock: 23,
    status: "active",
    featured: true,
    sales: 201,
    rating: 4.9
  },
  {
    id: 4,
    name: "Eco-Friendly Water Bottle",
    shortDescription: "Insulated stainless steel bottle that keeps drinks cold for 24h",
    price: 39.99,
    salePrice: null,
    image: "/api/placeholder/300/300",
    category: "Home & Garden",
    sku: "EWB-004",
    stock: 156,
    status: "draft",
    featured: false,
    sales: 45,
    rating: 4.7
  },
  {
    id: 5,
    name: "Professional Yoga Mat",
    shortDescription: "Non-slip exercise mat perfect for yoga and pilates",
    price: 79.99,
    salePrice: 69.99,
    image: "/api/placeholder/300/300",
    category: "Sports",
    sku: "PYM-005",
    stock: 78,
    status: "active",
    featured: false,
    sales: 156,
    rating: 4.5
  },
  {
    id: 6,
    name: "Artisan Coffee Beans",
    shortDescription: "Single-origin premium coffee beans, medium roast",
    price: 24.99,
    salePrice: null,
    image: "/api/placeholder/300/300",
    category: "Food & Drink",
    sku: "ACB-006",
    stock: 89,
    status: "active",
    featured: true,
    sales: 312,
    rating: 4.9
  }
];

const categories = ["All", "Electronics", "Clothing", "Home & Garden", "Sports", "Food & Drink"];
const statusOptions = ["All", "Active", "Draft", "Out of Stock"];

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedProducts, setSelectedProducts] = useState([]);

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesStatus = selectedStatus === "All" || 
                         (selectedStatus === "Active" && product.status === "active") ||
                         (selectedStatus === "Draft" && product.status === "draft") ||
                         (selectedStatus === "Out of Stock" && product.stock === 0);
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const toggleProductSelection = (productId) => {
    setSelectedProducts(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const selectAllProducts = () => {
    if (selectedProducts.length === filteredProducts.length) {
      setSelectedProducts([]);
    } else {
      setSelectedProducts(filteredProducts.map(p => p.id));
    }
  };

  const getStatusBadge = (product) => {
    if (product.status === "draft") {
      return <Badge variant="outline">Draft</Badge>;
    }
    if (product.stock === 0) {
      return <Badge variant="destructive">Out of Stock</Badge>;
    }
    if (product.salePrice) {
      return <Badge className="bg-green-500">On Sale</Badge>;
    }
    return <Badge className="bg-blue-500">Active</Badge>;
  };

  const totalProducts = mockProducts.length;
  const activeProducts = mockProducts.filter(p => p.status === "active").length;
  const draftProducts = mockProducts.filter(p => p.status === "draft").length;
  const outOfStockProducts = mockProducts.filter(p => p.stock === 0).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
        <div>
          <TypingAnimation 
            text="Products" 
            className="text-3xl font-bold tracking-tight"
            duration={120}
          />
          <p className="text-muted-foreground mt-2">
            Manage your product inventory and listings
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <AnimatedGradientText>
            📦 {totalProducts} Products
          </AnimatedGradientText>
          <Link href="/dashboard/ecommerce/products/new">
            <ShimmerButton>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </ShimmerButton>
          </Link>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProducts}</div>
            <p className="text-xs text-muted-foreground">All products in inventory</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Products</CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeProducts}</div>
            <p className="text-xs text-muted-foreground">Live on store</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Draft Products</CardTitle>
            <Edit className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{draftProducts}</div>
            <p className="text-xs text-muted-foreground">Pending publication</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Out of Stock</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{outOfStockProducts}</div>
            <p className="text-xs text-muted-foreground">Need restocking</p>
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
                placeholder="Search products by name or SKU..." 
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              
              <select 
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="flex h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {statusOptions.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
              
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                More Filters
              </Button>
            </div>
          </div>

          {selectedProducts.length > 0 && (
            <div className="flex items-center justify-between mt-4 p-3 bg-muted rounded-lg">
              <span className="text-sm font-medium">
                {selectedProducts.length} product{selectedProducts.length !== 1 ? 's' : ''} selected
              </span>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Copy className="mr-2 h-3 w-3" />
                  Duplicate
                </Button>
                <Button variant="outline" size="sm">
                  <Edit className="mr-2 h-3 w-3" />
                  Bulk Edit
                </Button>
                <Button variant="destructive" size="sm">
                  <Trash2 className="mr-2 h-3 w-3" />
                  Delete
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Products Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="group hover:shadow-lg transition-shadow duration-200">
            <div className="relative">
              {/* Product Image */}
              <div className="aspect-square bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center rounded-t-lg">
                <Package className="h-16 w-16 text-muted-foreground" />
              </div>
              
              {/* Status Badge */}
              <div className="absolute top-2 right-2">
                {getStatusBadge(product)}
              </div>
              
              {/* Featured Badge */}
              {product.featured && (
                <div className="absolute top-2 left-2">
                  <Badge className="bg-yellow-500">
                    <Star className="mr-1 h-3 w-3" />
                    Featured
                  </Badge>
                </div>
              )}
              
              {/* Selection Checkbox */}
              <div className="absolute bottom-2 left-2">
                <input
                  type="checkbox"
                  checked={selectedProducts.includes(product.id)}
                  onChange={() => toggleProductSelection(product.id)}
                  className="h-4 w-4 rounded border-gray-300"
                />
              </div>
            </div>
            
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Badge variant="outline">{product.category}</Badge>
                <div className="flex items-center space-x-1">
                  <Star className="h-3 w-3 text-yellow-500 fill-current" />
                  <span className="text-sm text-muted-foreground">{product.rating}</span>
                </div>
              </div>
              
              <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                <Link href={`/dashboard/ecommerce/products/${product.id}`}>
                  {product.name}
                </Link>
              </CardTitle>
              
              <CardDescription className="line-clamp-2">
                {product.shortDescription}
              </CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Pricing */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {product.salePrice ? (
                    <>
                      <span className="text-lg font-bold text-green-600">${product.salePrice}</span>
                      <span className="text-sm text-muted-foreground line-through">${product.price}</span>
                    </>
                  ) : (
                    <span className="text-lg font-bold">${product.price}</span>
                  )}
                </div>
                <div className="text-sm text-muted-foreground">
                  {product.stock} in stock
                </div>
              </div>
              
              {/* Product Details */}
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>SKU: {product.sku}</span>
                <span>{product.sales} sold</span>
              </div>
              
              {/* Actions */}
              <div className="flex space-x-2">
                <Link href={`/dashboard/ecommerce/products/${product.id}`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    <Eye className="mr-2 h-3 w-3" />
                    View
                  </Button>
                </Link>
                
                <Link href={`/dashboard/ecommerce/products/${product.id}/settings`} className="flex-1">
                  <Button variant="outline" size="sm" className="w-full">
                    <Edit className="mr-2 h-3 w-3" />
                    Edit
                  </Button>
                </Link>
                
                <Button variant="outline" size="icon">
                  <MoreHorizontal className="h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Package className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No products found</h3>
            <p className="text-muted-foreground text-center mb-6">
              {searchQuery || selectedCategory !== "All" || selectedStatus !== "All" 
                ? "Try adjusting your search criteria or filters"
                : "Get started by adding your first product to the inventory"
              }
            </p>
            {!searchQuery && selectedCategory === "All" && selectedStatus === "All" && (
              <Link href="/dashboard/ecommerce/products/new">
                <ShimmerButton>
                  <Plus className="mr-2 h-4 w-4" />
                  Add Your First Product
                </ShimmerButton>
              </Link>
            )}
          </CardContent>
        </Card>
      )}

      {/* Load More */}
      {filteredProducts.length > 0 && filteredProducts.length >= 6 && (
        <div className="flex justify-center">
          <Button variant="outline">
            Load More Products
          </Button>
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import Link from "next/link";
import { 
  ArrowLeft,
  Upload,
  X,
  DollarSign,
  Package,
  Tag,
  Image as ImageIcon,
  Calculator,
  Save,
  Eye,
  AlertCircle,
  RotateCcw,
  History,
  ExternalLink
} from "lucide-react";

// Mock product data - in a real app, this would come from API
const mockProductData = {
  id: 1,
  name: "Wireless Bluetooth Headphones",
  description: "Premium noise-canceling headphones with exceptional sound quality and 30-hour battery life. Features include active noise cancellation, premium drivers, comfortable over-ear design, and quick charge technology.",
  shortDescription: "Premium noise-canceling headphones with 30-hour battery life",
  regularPrice: "199.99",
  salePrice: "159.99",
  costPrice: "89.99",
  sku: "WBH-001",
  stockQuantity: "45",
  category: "electronics",
  tags: "headphones, bluetooth, wireless, noise-canceling",
  weight: "0.8",
  dimensions: "7.1 x 6.7 x 3.3 inches",
  isActive: true,
  trackInventory: true,
  allowBackorders: false,
  featured: true,
  images: [
    { id: 1, url: "/api/placeholder/400/400", name: "main-image.jpg", isMain: true },
    { id: 2, url: "/api/placeholder/400/400", name: "side-view.jpg", isMain: false },
    { id: 3, url: "/api/placeholder/400/400", name: "accessories.jpg", isMain: false }
  ]
};

export default function ProductSettingsPage({ params }) {
  const [formData, setFormData] = useState(mockProductData);
  const [productImages, setProductImages] = useState(mockProductData.images);
  const [errors, setErrors] = useState({});
  const [hasChanges, setHasChanges] = useState(false);
  const [activeTab, setActiveTab] = useState("general");

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => ({
      id: Date.now() + Math.random(),
      file,
      url: URL.createObjectURL(file),
      name: file.name,
      isMain: productImages.length === 0
    }));
    setProductImages(prev => [...prev, ...newImages]);
    setHasChanges(true);
  };

  const removeImage = (imageId) => {
    setProductImages(prev => prev.filter(img => img.id !== imageId));
    setHasChanges(true);
  };

  const setMainImage = (imageId) => {
    setProductImages(prev => prev.map(img => ({
      ...img,
      isMain: img.id === imageId
    })));
    setHasChanges(true);
  };

  const calculateProfitMargin = () => {
    const regular = parseFloat(formData.regularPrice) || 0;
    const cost = parseFloat(formData.costPrice) || 0;
    if (cost === 0) return 0;
    return ((regular - cost) / cost * 100).toFixed(1);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Product name is required';
    if (!formData.description.trim()) newErrors.description = 'Product description is required';
    if (!formData.regularPrice) newErrors.regularPrice = 'Regular price is required';
    if (!formData.sku.trim()) newErrors.sku = 'SKU is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) {
      return;
    }

    // Here you would typically send the data to your API
    console.log('Saving product:', { ...formData, images: productImages });
    
    setHasChanges(false);
    alert('Product updated successfully!');
  };

  const resetChanges = () => {
    setFormData(mockProductData);
    setProductImages(mockProductData.images);
    setHasChanges(false);
    setErrors({});
  };

  const tabs = [
    { id: "general", label: "General", icon: Package },
    { id: "pricing", label: "Pricing", icon: DollarSign },
    { id: "inventory", label: "Inventory", icon: Package },
    { id: "images", label: "Images", icon: ImageIcon },
    { id: "seo", label: "SEO", icon: Tag }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link 
            href={`/dashboard/ecommerce/products/${params.id}`} 
            className="flex items-center text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Product
          </Link>
          <div>
            <TypingAnimation 
              text="Product Settings" 
              className="text-3xl font-bold tracking-tight"
              duration={120}
            />
            <p className="text-muted-foreground mt-1">
              Edit product details and configuration
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <AnimatedGradientText>
            {hasChanges ? "🔄 Unsaved Changes" : "✅ All Saved"}
          </AnimatedGradientText>
          <Link href={`/dashboard/ecommerce/products/${params.id}`}>
            <Button variant="outline" size="sm">
              <Eye className="mr-2 h-4 w-4" />
              Preview
            </Button>
          </Link>
        </div>
      </div>

      {/* Unsaved Changes Warning */}
      {hasChanges && (
        <Card className="border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950/20">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-4 w-4 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-800 dark:text-yellow-200">
                  You have unsaved changes
                </span>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={resetChanges}>
                  <RotateCcw className="mr-2 h-3 w-3" />
                  Reset
                </Button>
                <Button size="sm" onClick={handleSave}>
                  <Save className="mr-2 h-3 w-3" />
                  Save Changes
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-4">
        {/* Sidebar Tabs */}
        <div className="space-y-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Settings</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <nav className="space-y-1 px-3 pb-3">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-2 px-3 py-2 text-left rounded-md transition-colors ${
                        activeTab === tab.id 
                          ? "bg-primary text-primary-foreground" 
                          : "hover:bg-muted"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-sm">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <History className="mr-2 h-3 w-3" />
                Version History
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <ExternalLink className="mr-2 h-3 w-3" />
                View Live Product
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Package className="mr-2 h-3 w-3" />
                Duplicate Product
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="md:col-span-3 space-y-6">
          {/* General Tab */}
          {activeTab === "general" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Package className="h-5 w-5" />
                  <span>General Information</span>
                </CardTitle>
                <CardDescription>
                  Basic product details and descriptions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Product Name *</Label>
                  <Input
                    id="name"
                    placeholder="Enter product name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className={errors.name ? "border-red-500" : ""}
                  />
                  {errors.name && (
                    <p className="text-sm text-red-500 flex items-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="shortDescription">Short Description</Label>
                  <Textarea
                    id="shortDescription"
                    placeholder="Brief product summary (visible in product listings)"
                    rows={2}
                    value={formData.shortDescription}
                    onChange={(e) => handleInputChange('shortDescription', e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Full Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Detailed product description, features, benefits..."
                    rows={6}
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className={errors.description ? "border-red-500" : ""}
                  />
                  {errors.description && (
                    <p className="text-sm text-red-500 flex items-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="category">Category *</Label>
                    <select 
                      id="category"
                      value={formData.category}
                      onChange={(e) => handleInputChange('category', e.target.value)}
                      className={`flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${errors.category ? "border-red-500" : ""}`}
                    >
                      <option value="">Select category</option>
                      <option value="electronics">Electronics</option>
                      <option value="clothing">Clothing</option>
                      <option value="books">Books</option>
                      <option value="home">Home & Garden</option>
                      <option value="sports">Sports</option>
                      <option value="toys">Toys</option>
                    </select>
                    {errors.category && (
                      <p className="text-sm text-red-500 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.category}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tags">Tags</Label>
                    <Input
                      id="tags"
                      placeholder="tag1, tag2, tag3"
                      value={formData.tags}
                      onChange={(e) => handleInputChange('tags', e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">Separate tags with commas</p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="weight">Weight (lbs)</Label>
                    <Input
                      id="weight"
                      type="number"
                      step="0.1"
                      placeholder="0.0"
                      value={formData.weight}
                      onChange={(e) => handleInputChange('weight', e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dimensions">Dimensions (L x W x H)</Label>
                    <Input
                      id="dimensions"
                      placeholder="0 x 0 x 0 inches"
                      value={formData.dimensions}
                      onChange={(e) => handleInputChange('dimensions', e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Pricing Tab */}
          {activeTab === "pricing" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <DollarSign className="h-5 w-5" />
                  <span>Pricing</span>
                </CardTitle>
                <CardDescription>
                  Set your product pricing and profit calculations
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="regularPrice">Regular Price * ($)</Label>
                    <Input
                      id="regularPrice"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.regularPrice}
                      onChange={(e) => handleInputChange('regularPrice', e.target.value)}
                      className={errors.regularPrice ? "border-red-500" : ""}
                    />
                    {errors.regularPrice && (
                      <p className="text-sm text-red-500 flex items-center">
                        <AlertCircle className="h-3 w-3 mr-1" />
                        {errors.regularPrice}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="salePrice">Sale Price ($)</Label>
                    <Input
                      id="salePrice"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.salePrice}
                      onChange={(e) => handleInputChange('salePrice', e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">Leave empty if not on sale</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="costPrice">Cost Price ($)</Label>
                    <Input
                      id="costPrice"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.costPrice}
                      onChange={(e) => handleInputChange('costPrice', e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">For profit calculations</p>
                  </div>
                </div>

                {/* Profit Margin Calculator */}
                {(formData.regularPrice && formData.costPrice) && (
                  <Card className="border-muted">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Calculator className="h-4 w-4 text-muted-foreground" />
                          <span className="text-sm font-medium">Profit Analysis</span>
                        </div>
                        <Badge variant="secondary" className="text-sm">
                          {calculateProfitMargin()}% Margin
                        </Badge>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Profit per unit:</span>
                          <div className="font-semibold">
                            ${((parseFloat(formData.regularPrice) || 0) - (parseFloat(formData.costPrice) || 0)).toFixed(2)}
                          </div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Break-even price:</span>
                          <div className="font-semibold">
                            ${formData.costPrice}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </CardContent>
            </Card>
          )}

          {/* Inventory Tab */}
          {activeTab === "inventory" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Package className="h-5 w-5" />
                  <span>Inventory Management</span>
                </CardTitle>
                <CardDescription>
                  Manage stock levels and inventory settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="sku">SKU *</Label>
                  <Input
                    id="sku"
                    placeholder="PROD-001"
                    value={formData.sku}
                    onChange={(e) => handleInputChange('sku', e.target.value)}
                    className={errors.sku ? "border-red-500" : ""}
                  />
                  {errors.sku && (
                    <p className="text-sm text-red-500 flex items-center">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      {errors.sku}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <Label htmlFor="trackInventory" className="flex flex-col space-y-1">
                    <span>Track Inventory</span>
                    <span className="text-sm text-muted-foreground">Monitor stock levels</span>
                  </Label>
                  <Switch
                    id="trackInventory"
                    checked={formData.trackInventory}
                    onCheckedChange={(checked) => handleInputChange('trackInventory', checked)}
                  />
                </div>

                {formData.trackInventory && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="stockQuantity">Stock Quantity</Label>
                      <Input
                        id="stockQuantity"
                        type="number"
                        placeholder="0"
                        value={formData.stockQuantity}
                        onChange={(e) => handleInputChange('stockQuantity', e.target.value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="allowBackorders" className="flex flex-col space-y-1">
                        <span>Allow Backorders</span>
                        <span className="text-sm text-muted-foreground">Sell when out of stock</span>
                      </Label>
                      <Switch
                        id="allowBackorders"
                        checked={formData.allowBackorders}
                        onCheckedChange={(checked) => handleInputChange('allowBackorders', checked)}
                      />
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          )}

          {/* Images Tab */}
          {activeTab === "images" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ImageIcon className="h-5 w-5" />
                  <span>Product Images</span>
                </CardTitle>
                <CardDescription>
                  Manage product images and gallery
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Upload Area */}
                  <div className="border-2 border-dashed border-muted rounded-lg p-8">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <Upload className="h-12 w-12 text-muted-foreground" />
                      <div>
                        <p className="text-lg font-medium">Upload Product Images</p>
                        <p className="text-sm text-muted-foreground">
                          Drag and drop images here, or click to browse
                        </p>
                      </div>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <Label htmlFor="image-upload" className="cursor-pointer">
                        <Button variant="outline">
                          <Upload className="mr-2 h-4 w-4" />
                          Choose Images
                        </Button>
                      </Label>
                    </div>
                  </div>

                  {/* Image Grid */}
                  {productImages.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {productImages.map((image) => (
                        <div key={image.id} className="relative group">
                          <div className="aspect-square rounded-lg overflow-hidden border">
                            <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
                              <ImageIcon className="h-8 w-8 text-muted-foreground" />
                            </div>
                          </div>
                          <Button
                            variant="destructive"
                            size="icon"
                            className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeImage(image.id)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                          <div className="absolute bottom-1 left-1 flex space-x-1">
                            <Badge className={image.isMain ? "bg-blue-500" : "bg-gray-500"}>
                              {image.isMain ? 'Main' : 'Gallery'}
                            </Badge>
                            {!image.isMain && (
                              <Button
                                size="sm"
                                variant="secondary"
                                className="h-5 text-xs px-2"
                                onClick={() => setMainImage(image.id)}
                              >
                                Set Main
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* SEO Tab */}
          {activeTab === "seo" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Tag className="h-5 w-5" />
                  <span>SEO Settings</span>
                </CardTitle>
                <CardDescription>
                  Optimize your product for search engines
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="metaTitle">Meta Title</Label>
                  <Input
                    id="metaTitle"
                    placeholder="Product title for search results"
                    value={formData.name}
                    onChange={(e) => handleInputChange('metaTitle', e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">60 characters recommended</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="metaDescription">Meta Description</Label>
                  <Textarea
                    id="metaDescription"
                    rows={3}
                    placeholder="Brief description for search results"
                    value={formData.shortDescription}
                    onChange={(e) => handleInputChange('metaDescription', e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">160 characters recommended</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="urlSlug">URL Slug</Label>
                  <Input
                    id="urlSlug"
                    placeholder="product-url-slug"
                    value={formData.name.toLowerCase().replace(/\s+/g, '-')}
                    onChange={(e) => handleInputChange('urlSlug', e.target.value)}
                  />
                  <p className="text-xs text-muted-foreground">URL-friendly version of the product name</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Status & Visibility */}
          <Card>
            <CardHeader>
              <CardTitle>Status & Visibility</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="isActive" className="flex flex-col space-y-1">
                  <span>Active Product</span>
                  <span className="text-sm text-muted-foreground">Visible in store</span>
                </Label>
                <Switch
                  id="isActive"
                  checked={formData.isActive}
                  onCheckedChange={(checked) => handleInputChange('isActive', checked)}
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <Label htmlFor="featured" className="flex flex-col space-y-1">
                  <span>Featured Product</span>
                  <span className="text-sm text-muted-foreground">Show in featured section</span>
                </Label>
                <Switch
                  id="featured"
                  checked={formData.featured}
                  onCheckedChange={(checked) => handleInputChange('featured', checked)}
                />
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex justify-between items-center">
            <Button variant="outline" onClick={resetChanges}>
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset Changes
            </Button>
            <div className="flex space-x-2">
              <Button variant="outline">
                <Eye className="mr-2 h-4 w-4" />
                Preview Changes
              </Button>
              <ShimmerButton onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Save Product
              </ShimmerButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

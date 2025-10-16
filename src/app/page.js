"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import AnimatedGradientText from "@/components/magicui/animated-gradient-text";
import { RainbowButton } from "@/components/ui/rainbow-button"
import TypingAnimation from "@/components/magicui/typing-animation";
import { Github } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <TypingAnimation
            text="Next.js + Shadcn UI + Magic UI"
            className="text-4xl md:text-6xl font-bold mb-6"
          />

          <AnimatedGradientText className="mb-8">
            ✨ Beautiful components working together
          </AnimatedGradientText>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            This demo showcases the integration of Next.js with Tailwind CSS, Shadcn UI components,
            and Magic UI animations. Everything is working seamlessly together!
          </p>
          <div className="mt-8 space-x-4 flex justify-center">
            <RainbowButton
              onClick={() => window.location.href = '/dashboard'}
            >
              Got to Dashboard
            </RainbowButton>
            <Button
              onClick={() => window.open('https://github.com/AskCodi/nextjs-dashboard', '_blank')}
              variant="outline"
            >
              <Github />
              Repo
            </Button>
          </div>
        </div>

        {/* Cards Section */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          <Card className="animate-fadeIn">
            <CardHeader>
              <CardTitle>Shadcn UI Components</CardTitle>
              <CardDescription>
                Beautiful and accessible React components
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className="mt-2"
                  />
                </div>
                <Button className="w-full">Subscribe</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fadeIn [animation-delay:200ms]">
            <CardHeader>
              <CardTitle>Magic UI Effects</CardTitle>
              <CardDescription>
                Stunning animations and visual effects
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-4">
              <RainbowButton>
                Rainbow Button
              </RainbowButton>
              <RainbowButton
                variant="outline"
              >
                Outline Rainbow
              </RainbowButton>
            </CardContent>
          </Card>

          <Card className="animate-fadeIn [animation-delay:400ms]">
            <CardHeader>
              <CardTitle>Tailwind CSS</CardTitle>
              <CardDescription>
                Utility-first CSS framework
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded"></div>
                <div className="h-4 bg-gradient-to-r from-green-400 to-blue-500 rounded"></div>
                <div className="h-4 bg-gradient-to-r from-purple-400 to-pink-400 rounded"></div>
                <div className="h-4 bg-gradient-to-r from-yellow-400 to-red-500 rounded"></div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Interactive Section */}
        <Card className="mb-12">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Interactive Demo</CardTitle>
            <CardDescription>
              Try out the components below
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Shadcn UI Form</h3>
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" className="mt-1" />
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Input id="message" placeholder="Your message" className="mt-1" />
                  </div>
                  <Button variant="outline" className="w-full">
                    Send Message
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Magic UI Buttons</h3>
                <div className="space-y-3">
                  <RainbowButton className="w-full">
                    Primary Action
                  </RainbowButton>
                  <RainbowButton
                    variant="outline"
                    className="w-full"
                  >
                    Secondary Action
                  </RainbowButton>
                  <AnimatedGradientText className="w-full">
                    Gradient Text Effect
                  </AnimatedGradientText>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features List */}
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl text-center">What &apos;s Included</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <h4 className="font-semibold text-green-600">✅ Next.js 15</h4>
                <p className="text-sm text-muted-foreground">Latest version with App Router</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-green-600">✅ Tailwind CSS</h4>
                <p className="text-sm text-muted-foreground">Utility-first CSS framework</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-green-600">✅ Shadcn UI</h4>
                <p className="text-sm text-muted-foreground">Beautiful React components</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-green-600">✅ Magic UI</h4>
                <p className="text-sm text-muted-foreground">Stunning animations and effects</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-green-600">✅ Framer Motion</h4>
                <p className="text-sm text-muted-foreground">Production-ready animations</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-green-600">✅ Dark Mode</h4>
                <p className="text-sm text-muted-foreground">Built-in theme support</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

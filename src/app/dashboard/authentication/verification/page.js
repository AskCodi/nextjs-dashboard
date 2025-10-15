"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import TypingAnimation from "@/components/magicui/typing-animation";
import ShimmerButton from "@/components/magicui/shimmer-button";
import { 
  ArrowLeft,
  Mail,
  Smartphone,
  AlertCircle,
  CheckCircle2,
  Clock,
  Shield,
  RefreshCw,
  Key
} from "lucide-react";

export default function VerificationPage() {
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [verificationMethod, setVerificationMethod] = useState('email'); // email, sms, app
  const [isSuccess, setIsSuccess] = useState(false);
  
  const inputRefs = useRef([]);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      setCanResend(true);
    }
  }, [resendTimer]);

  const handleInputChange = (index, value) => {
    if (value.length > 1) {
      // Handle paste
      const pastedCode = value.slice(0, 6).split('');
      const newCode = [...verificationCode];
      pastedCode.forEach((char, i) => {
        if (index + i < 6) {
          newCode[index + i] = char;
        }
      });
      setVerificationCode(newCode);
      
      // Focus on the last filled input or the next empty one
      const nextIndex = Math.min(index + pastedCode.length, 5);
      inputRefs.current[nextIndex]?.focus();
      return;
    }

    if (!/^\d*$/.test(value)) return; // Only allow digits

    const newCode = [...verificationCode];
    newCode[index] = value;
    setVerificationCode(newCode);
    setError("");

    // Move to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !verificationCode[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const code = verificationCode.join('');
    if (code.length !== 6) {
      setError("Please enter the complete 6-digit verification code");
      return;
    }

    setIsLoading(true);
    setError("");

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Simulate success/error
    if (code === '123456') {
      setIsSuccess(true);
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 2000);
    } else {
      setError("Invalid verification code. Please try again.");
      setVerificationCode(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
    }
    
    setIsLoading(false);
  };

  const handleResend = async () => {
    if (!canResend) return;

    setCanResend(false);
    setResendTimer(60);
    setError("");
    
    // Simulate resend API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Show success message (in real app, this would be a toast)
    console.log(`Verification code resent via ${verificationMethod}`);
  };

  const switchMethod = (method) => {
    setVerificationMethod(method);
    setVerificationCode(['', '', '', '', '', '']);
    setError("");
    setResendTimer(60);
    setCanResend(false);
    inputRefs.current[0]?.focus();
  };

  if (isSuccess) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Link href="/dashboard/authentication">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <TypingAnimation 
              text="Verification Complete" 
              className="text-3xl font-bold tracking-tight"
              duration={80}
            />
            <p className="text-muted-foreground mt-2">
              Your account has been successfully verified.
            </p>
          </div>
        </div>

        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="h-8 w-8 text-green-600 dark:text-green-400" />
              </div>
              <CardTitle className="text-green-900 dark:text-green-100">Verification Successful!</CardTitle>
              <CardDescription>
                Welcome to our platform. You&apos;ll be redirected to your dashboard shortly.
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="animate-pulse">
                <p className="text-sm text-muted-foreground">Redirecting to dashboard...</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  const getMethodIcon = () => {
    switch (verificationMethod) {
      case 'sms': return <Smartphone className="h-6 w-6 text-primary" />;
      case 'app': return <Key className="h-6 w-6 text-primary" />;
      default: return <Mail className="h-6 w-6 text-primary" />;
    }
  };

  const getMethodDescription = () => {
    switch (verificationMethod) {
      case 'sms': return "We've sent a 6-digit code to your phone number ending in ****56";
      case 'app': return "Open your authenticator app and enter the 6-digit code";
      default: return "We've sent a 6-digit code to your email address";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <Link href="/dashboard/authentication">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <TypingAnimation 
            text="Email Verification" 
            className="text-3xl font-bold tracking-tight"
            duration={80}
          />
          <p className="text-muted-foreground mt-2">
            Enter the verification code to complete your account setup.
          </p>
        </div>
      </div>

      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
              {getMethodIcon()}
            </div>
            <CardTitle>Verify Your Account</CardTitle>
            <CardDescription>
              {getMethodDescription()}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Method Selection */}
            <div className="flex justify-center space-x-2">
              <Button
                type="button"
                variant={verificationMethod === 'email' ? 'default' : 'outline'}
                size="sm"
                onClick={() => switchMethod('email')}
              >
                <Mail className="h-4 w-4 mr-1" />
                Email
              </Button>
              <Button
                type="button"
                variant={verificationMethod === 'sms' ? 'default' : 'outline'}
                size="sm"
                onClick={() => switchMethod('sms')}
              >
                <Smartphone className="h-4 w-4 mr-1" />
                SMS
              </Button>
              <Button
                type="button"
                variant={verificationMethod === 'app' ? 'default' : 'outline'}
                size="sm"
                onClick={() => switchMethod('app')}
              >
                <Key className="h-4 w-4 mr-1" />
                App
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Verification Code Input */}
              <div className="space-y-2">
                <Label className="text-center block">Verification Code</Label>
                <div className="flex justify-center space-x-2">
                  {verificationCode.map((digit, index) => (
                    <Input
                      key={index}
                      ref={el => inputRefs.current[index] = el}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      className={`w-12 h-12 text-center text-lg font-semibold ${
                        error ? 'border-red-500' : ''
                      }`}
                      value={digit}
                      onChange={(e) => handleInputChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      onFocus={(e) => e.target.select()}
                    />
                  ))}
                </div>
                {error && (
                  <p className="text-sm text-red-600 flex items-center justify-center">
                    <AlertCircle className="h-4 w-4 mr-1" />
                    {error}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <ShimmerButton 
                type="submit" 
                className="w-full"
                disabled={isLoading || verificationCode.join('').length !== 6}
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Verifying...
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Verify Account
                  </>
                )}
              </ShimmerButton>
            </form>

            {/* Resend Section */}
            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                Didn&apos;t receive the code?
              </p>
              {canResend ? (
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="sm"
                  onClick={handleResend}
                  className="text-primary"
                >
                  <RefreshCw className="h-4 w-4 mr-1" />
                  Resend Code
                </Button>
              ) : (
                <div className="flex items-center justify-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-1" />
                  Resend in {resendTimer}s
                </div>
              )}
            </div>

            {/* Help Links */}
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center space-x-4 text-sm">
                <Link 
                  href="/dashboard/authentication/signin" 
                  className="text-primary hover:underline"
                >
                  Back to Sign In
                </Link>
                <span className="text-muted-foreground">•</span>
                <Link 
                  href="/support" 
                  className="text-primary hover:underline"
                >
                  Need Help?
                </Link>
              </div>
            </div>

            {/* Security Notice */}
            <div className="p-3 bg-muted/50 rounded-lg">
              <div className="flex items-start space-x-2">
                <Shield className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-xs text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">Security Tip</p>
                  <p>Never share your verification code with anyone. Our support team will never ask for it.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Demo Instructions */}
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">Demo Instructions</h4>
          <div className="text-sm text-blue-700 dark:text-blue-200 space-y-1">
            <p><strong>Demo Code:</strong> 123456</p>
            <p>Enter this code to simulate successful verification.</p>
            <p>Any other 6-digit code will show an error for demonstration.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

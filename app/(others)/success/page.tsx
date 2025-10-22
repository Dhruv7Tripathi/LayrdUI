"use client";

import { useEffect, useState } from "react";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function SuccessPage() {
  const [loading, setLoading] = useState(true);
  const [verified, setVerified] = useState(false);
  const [seconds, setSeconds] = useState(10);

  useEffect(() => {
    const checkPayment = async () => {
      try {
        const res = await fetch("/api/verify-payment");
        const data = await res.json();
        setVerified(data.isPro === true);
      } catch (err) {
        console.error("Verification failed:", err);
      } finally {
        setLoading(false);
      }
    };

    checkPayment();
  }, []);

  useEffect(() => {
    if (verified) {
      const interval = setInterval(() => {
        setSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            window.location.href = "/templates/polar-auth";
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [verified]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
        <Card className="w-full max-w-md border-0 bg-background/80">
          <CardContent className="flex flex-col items-center justify-center space-y-6 p-8 text-center">
            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-semibold tracking-tight">
                Verifying your payment
              </h1>
              <p className="text-sm text-muted-foreground">
                Please wait a moment while we confirm your transaction.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!verified) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
        <Card className="w-full max-w-md border-0 bg-background/80">
          <CardContent className="flex flex-col items-center justify-center space-y-6 p-8 text-center">
            <div className="relative">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500">
                <XCircle className="h-8 w-8 text-red-100" />
              </div>
            </div>
            <div className="space-y-3">
              <h1 className="text-2xl font-semibold tracking-tight text-red-500">
                Payment Not Confirmed
              </h1>
              <p className="text-sm leading-relaxed text-muted-foreground">
                If you completed the checkout, please wait a few minutes for
                processing or contact our support team for assistance.
              </p>
            </div>
            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.location.reload()}
              >
                Refresh Payment Status
              </Button>
              <Link href={"https://x.com/dhruvtripathi77"} target="_blank">
                <Button variant="secondary" size="sm">
                  Contact Support
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background to-muted/20 p-4">
      <Card className="w-full max-w-md border-0 bg-background/80">
        <CardContent className="flex flex-col items-center justify-center space-y-6 p-8 text-center">
          <div className="relative">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 duration-500 animate-in zoom-in dark:bg-green-900/30">
              <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <div className="space-y-3">
            <h1 className="text-2xl font-semibold tracking-tight text-green-600 dark:text-green-400">
              Payment Successful! 🎉
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Your account has been upgraded to{" "}
              <span className="font-semibold text-foreground">LayrdUI</span>
              . You now have access to polar auth premium Boilerplate.
            </p>
            <p className="text-xs text-muted-foreground">
              Redirecting in {seconds} seconds…
            </p>
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              onClick={() =>
                (window.location.href = "/templates/polar-auth")
              }
              className="bg-green-600 hover:bg-green-700"
            >
              Explore Template
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
"use client";

// Shown instead of the app when the signed-in user has no active trial or
// subscription. Starts a 7-day free trial via Stripe Checkout.
import { useState } from "react";
import { Card } from "@/components/ui/MyCard";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function Paywall() {
  const [loading, setLoading] = useState(false);

  const startTrial = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        toast.error("Couldn't start checkout — please try again.");
        setLoading(false);
      }
    } catch {
      toast.error("Couldn't start checkout — please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-sage-light via-white to-blue/10 flex items-center justify-center px-5">
      <Card className="max-w-sm w-full text-center py-8">
        <div className="w-16 h-16 mx-auto rounded-full bg-linear-to-br from-sage to-blue flex items-center justify-center text-4xl mb-2">
          🦷
        </div>
        <h1 className="text-2xl font-display font-bold text-ink">Start your free trial</h1>
        <p className="text-sm text-ink-light font-body leading-relaxed">
          7 days free, then a monthly subscription. Cancel anytime before the trial ends and you
          won&apos;t be charged.
        </p>
        <Button onClick={startTrial} disabled={loading} className="w-full">
          {loading ? "Redirecting…" : "Start 7-day free trial →"}
        </Button>
      </Card>
    </div>
  );
}

"use client"

import { Button } from "@/components/ui/button";
import cancelSubscription from "@/lib/paddle/cancel-subscription";

export default function CancelSubscriptionButton({ subscriptionId }: { subscriptionId: string }) {
  
    return (
            <Button onClick={() => cancelSubscription(subscriptionId)}>Cancel</Button>
    );
}
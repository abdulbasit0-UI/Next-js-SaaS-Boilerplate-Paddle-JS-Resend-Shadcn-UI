import { Card } from "@/components/ui/card";
import { getCustomerId } from "@/lib/paddle/get-customer-id";
import { getPaddleInstance } from "@/lib/paddle/get-paddle-instance";
import CancelSubscriptionButton from "@/components/billing/cancel-subscription-button";


export default async function BillingPage() {
    const customerId = await getCustomerId()!;
    const subscriptionCollection =  getPaddleInstance().subscriptions.get(customerId);

    const subscriptions = await subscriptionCollection.next();

  

    return (
        <div>
            <h1>Billing</h1>
            <p>Customer ID: {customerId}</p>
            {subscriptions && (
                subscriptions.map((subscription) => (
                    <Card key={subscription.id}>
                        <p>Subscription ID: {subscription.id}</p>
                        <p>Status: {subscription.status}</p>
                        <CancelSubscriptionButton subscriptionId={subscription.id}  />
                    </Card>
                ))
            )}
        </div>
    );
}
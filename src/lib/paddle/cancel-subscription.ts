"use server"

import { getPaddleInstance } from "./get-paddle-instance";

const cancelSubscription = async (subscriptionId: string) => {
    await getPaddleInstance().subscriptions.cancel(subscriptionId, {
        effectiveFrom: 'immediately'
    }
    );
}

export default cancelSubscription;
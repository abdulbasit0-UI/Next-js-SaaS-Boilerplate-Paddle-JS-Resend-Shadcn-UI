// src/app/pricing/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Paddle, initializePaddle } from '@paddle/paddle-js';
import { useSession } from 'next-auth/react';

const plans = [
    {
        name: 'Basic',
        price: '$9/mo',
        limit: '10 todos',
        paddlePlanId: 'pri_01jvevwrx4bvzr9tefw1hvy0zd',
    },
    {
        name: 'Pro',
        price: '$19/mo',
        limit: '20 todos',
        paddlePlanId: 'pri_01jvevdwwtaz9jfn94ecs8nz3q',
    },
    {
        name: 'Business',
        price: '$39/mo',
        limit: '50 todos',
        paddlePlanId: 'pri_01jvevx9jw2jnr6m56qaqhz0cq',
    },
];

export default function PricingPage() {
    const { data: session, status } = useSession();
    const [paddle, setPaddle] = useState<Paddle | null>(null);

    useEffect(() => {
        initializePaddle({ environment: 'sandbox', token: 'test_f4604aaaa6d7de3cc2ea28264a6' }).then(
            (paddleInstance: Paddle | undefined) => {
                if (paddleInstance) {
                    setPaddle(paddleInstance);
                }
            },
        );
    }, []);


    const handleCheckout = (planId: string) => {
        paddle?.Checkout.open({
            items: [{ priceId: planId, quantity: 1 }],
            customData: {
                userId: session?.user?.id!,
            },
            customer: {
                email: session?.user?.email!,
            }
        });
    };

    console.log(session?.user);

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-bold text-center mb-12">Choose Your Plan {session?.user?.id}</h1>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {plans.map(plan => (
                    <div key={plan.paddlePlanId} className="border rounded-lg p-6 text-center shadow">
                        <h3 className="text-2xl font-bold">{plan.name}</h3>
                        <p className="text-3xl font-bold my-4">{plan.price}</p>
                        <p className="text-gray-600 mb-6">{plan.limit}</p>
                        <Button
                            className="w-full"
                            onClick={() => handleCheckout(plan.paddlePlanId)}
                        >
                            Get Started
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    );
}
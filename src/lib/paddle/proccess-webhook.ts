// src/lib/paddle/process-webhook.ts
import { EventEntity, EventName } from '@paddle/paddle-node-sdk';
import prisma from '@/lib/db/prisma';
import { getPlanLimits } from '../subscription/plans';
export class ProcessWebhook {
  async processEvent(event: EventEntity) {
    switch (event.eventType) {
      case EventName.CustomerCreated:
      case EventName.CustomerUpdated:
        await this.handleCustomerEvent(event);
        break;

      case EventName.SubscriptionCreated:
      case EventName.SubscriptionUpdated:
      case EventName.SubscriptionCanceled:
        await this.handleSubscriptionEvent(event);
        break;

      default:
        console.log(`Unhandled Paddle event: ${event.eventType}`);
    }
  }

  private async handleCustomerEvent(event: any) {
    const { id: paddleCustomerId, email, name } = event.data;

    await prisma.user.upsert({
      where: { paddleId: paddleCustomerId },
      update: {
        email,
        name,
      },
      create: {
        paddleId: paddleCustomerId,
        email,
        name,
        // Default to free plan (Basic)
        subscription: {
          create: {
            paddleSubscriptionId: '',
            paddlePlanId: '', // will be set later
            status: 'inactive',
            currentPeriodStart: new Date(),
            currentPeriodEnd: new Date(),
          },
        },
      },
    });
  }


  private async handleSubscriptionEvent(event: any) {
    const sub = event.data;
    // Find user by paddleId (customerId)
    const user = await prisma.user.findUnique({
      where: { id: sub.customData?.userId! },
    });

    if (!user?.paddleId) {
      await prisma.user.update({
        where: { id: sub.customData?.userId! },
        data: {
          paddleId: sub.customerId!,
        },
      });
    }

    if (!user) {
      console.warn(`User not found for userId: ${sub.customData?.userId}`);
      return;
    }

    const planId = sub.items?.[0]?.price?.id || null;
    const { maxTodos } = getPlanLimits(planId);

    // Update or create subscription
    await prisma.subscription.upsert({
      where: { paddleSubscriptionId: sub.id },
      update: {
        paddlePlanId: planId,
        status: sub.status,
        currentPeriodStart: new Date(sub.currentBillingPeriod.startsAt),
        currentPeriodEnd: new Date(sub.currentBillingPeriod.endsAt),
        cancelAtPeriodEnd: sub.cancelledAt ? true : false,
        updatedAt: new Date(),
      },
      create: {
        paddleSubscriptionId: sub.id,
        paddlePlanId: planId,
        status: sub.status,
        currentPeriodStart: new Date(sub.currentBillingPeriod.startsAt),
        currentPeriodEnd: new Date(sub.currentBillingPeriod.endsAt),
        userId: sub.customData?.userId!,
      },
    });

    // Optional: Update user meta or send email
    console.log(`Subscription updated for user ${user.id}`);
  }
}
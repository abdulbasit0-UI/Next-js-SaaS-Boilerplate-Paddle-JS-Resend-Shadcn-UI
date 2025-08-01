// src/lib/auth/getUserWithPlan.ts
import prisma from '@/lib/db/prisma';
import { getPlanLimits } from '@/lib/subscription/plans';
import { auth } from './auth';

export async function getUserWithPlan() {
    const session = await auth();
    if (!session?.user?.email) return null;

    const user = await prisma.user.findUnique({
        where: { email: session.user.email },
        include: { subscription: true },
    });

    if (!user) return null;

    const planId = user.subscription?.paddlePlanId || null;
    const { maxTodos } = getPlanLimits(planId);

  return {
    user,
    plan: {
      maxTodos,
      currentPlan: planId,
    },
  };
}
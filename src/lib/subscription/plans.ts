// src/lib/subscription/plans.ts
export const getPlanLimits = (paddlePlanId: string | null) => {
    if (!paddlePlanId) return { maxTodos: parseInt(process.env.NEXT_PUBLIC_BASIC_LIMIT!) };
  
    const plans: Record<string, { name: string; maxTodos: number }> = {
      'pri_01j1k2m3n4o5p6q7r8s9t0u1v': { name: 'Basic', maxTodos: 10 },
      'pri_01j1k2m3n4o5p6q7r8s9t0u1w': { name: 'Pro', maxTodos: 20 },
      'pri_01j1k2m3n4o5p6q7r8s9t0u1x': { name: 'Business', maxTodos: 50 },
    };
  
    return plans[paddlePlanId] || { maxTodos: 10 }; // fallback to Basic
  };
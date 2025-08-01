// src/app/dashboard/page.tsx
import { getUserWithPlan } from '@/lib/auth/getUserWithPlan';
import { getTodos } from '@/lib/actions/todo';
import TodoList from '@/components/todo/TodoList';
import PlanUsage from '@/components/todo/PlanUsage';

export default async function DashboardPage() {
  const result = await getUserWithPlan();
  if (!result) return <div>Unauthorized</div>;


  const { user, plan } = result;
  const todos = await getTodos(user.id);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Your Todos</h1>

      <PlanUsage current={todos.length} max={plan.maxTodos} />

      <TodoList todos={todos} max={plan.maxTodos} userId={user.id} />
    </div>
  );
}
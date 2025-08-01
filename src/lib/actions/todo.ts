// src/lib/actions/todo.ts
'use server';

import prisma from '@/lib/db/prisma';
import { getUserWithPlan } from '@/lib/auth/getUserWithPlan';

export async function getTodos(userId: string) {
  return prisma.todo.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
  });
}

export async function createTodo(data: { title: string; userId: string }) {
  const result = await getUserWithPlan();
  if (!result) throw new Error('Unauthorized');
  
  const todoCount = await prisma.todo.count({ where: { userId: data.userId } });
  if (todoCount >= result.plan.maxTodos) {
    throw new Error(`You've reached your limit of ${result.plan.maxTodos} todos.`);
  }

  return prisma.todo.create({ data: {
    title: data.title,
    userId: data.userId,
  } });
}

export async function updateTodo(id: string, completed: boolean) {
  const result = await getUserWithPlan();
  if (!result) throw new Error('Unauthorized');

  return prisma.todo.update({
    where: { id },
    data: { completed },
  });
}

export async function deleteTodo(id: string) {
  const result = await getUserWithPlan();
  if (!result) throw new Error('Unauthorized');

  return prisma.todo.delete({ where: { id } });
}
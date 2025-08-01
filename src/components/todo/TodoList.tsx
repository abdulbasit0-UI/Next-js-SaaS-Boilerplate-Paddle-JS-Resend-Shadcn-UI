// src/components/todo/TodoList.tsx
'use client';

import { useState } from 'react';
import { createTodo, updateTodo, deleteTodo } from '@/lib/actions/todo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export default function TodoList({ todos: initialTodos, max, userId }: { todos: any[]; max: number; userId: string }) {
  const [todos, setTodos] = useState(initialTodos);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);

  const addTodo = async () => {
    if (!title.trim() || loading) return;
    if (todos.length >= max) {
      toast(`You can only have ${max} todos on your plan.`);
      return;
    }

    setLoading(true);
    try {
      const newTodo = await createTodo({ title, userId }); // We'll pass userId via props or context
      setTodos([newTodo, ...todos]);
      setTitle('');
      toast('Todo added!');
    } catch (error: any) {
      toast(error.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleComplete = async (id: string, completed: boolean) => {
    const updated = await updateTodo(id, !completed);
    setTodos(todos.map(t => t.id === id ? updated : t));
  };

  const removeTodo = async (id: string) => {
    await deleteTodo(id);
    setTodos(todos.filter(t => t.id !== id));
    toast('Todo deleted');
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a new task"
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
        />
        <Button onClick={addTodo} disabled={loading}>
          Add
        </Button>
      </div>

      {todos.length === 0 ? (
        <p className="text-gray-500">No todos yet. Add one above!</p>
      ) : (
        <ul className="space-y-2">
          {todos.map(todo => (
            <li key={todo.id} className="flex items-center gap-2 p-2 border rounded">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id, todo.completed)}
                className="h-4 w-4"
              />
              <span className={todo.completed ? 'line-through text-gray-500' : ''}>
                {todo.title}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeTodo(todo.id)}
                className="ml-auto text-red-500"
              >
                Delete
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
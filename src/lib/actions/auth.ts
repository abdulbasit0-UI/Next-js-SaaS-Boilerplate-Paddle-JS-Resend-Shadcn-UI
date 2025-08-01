// src/lib/actions/auth.ts
'use server';

import prisma from '@/lib/db/prisma';
import { sendWelcomeEmail } from '@/lib/resend/SendEmail';
import { hash } from 'bcryptjs';
import { redirect } from 'next/navigation';

export type RegisterState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    password?: string[];
  };
};

export async function registerUser(
  prevState: RegisterState,
  formData: FormData
): Promise<RegisterState> {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const hashedPassword = await hash(password, 10);

  try {
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return {
        message: 'User already exists.',
        errors: { email: ['Email is already taken.'] },
      };
    }

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    // Send welcome email
    await sendWelcomeEmail(user.email, user.name || 'there');

    redirect('/auth/signin?registered=true');
  } catch (error) {
    console.log(error);
    return {
      message: 'Something went wrong. Please try again.',
    };
  }

  return { message: 'User created successfully!' };
}
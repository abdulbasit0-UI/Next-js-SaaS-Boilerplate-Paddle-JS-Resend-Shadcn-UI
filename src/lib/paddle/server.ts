// src/lib/paddle/server.ts
import { Paddle } from '@paddle/paddle-node-sdk';

let paddle: Paddle | null = null;

export const getPaddle = () => {
  if (!paddle) {
    paddle = new Paddle(process.env.PADDLE_API_KEY!, {
      // Optional: enable logging in dev
      // logger: console,
    });
  }
  return paddle;
};
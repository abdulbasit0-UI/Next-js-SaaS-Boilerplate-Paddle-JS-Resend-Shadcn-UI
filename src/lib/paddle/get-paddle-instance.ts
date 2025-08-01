// src/lib/paddle/get-paddle-instance.ts
import { Environment, LogLevel, Paddle, PaddleOptions } from '@paddle/paddle-node-sdk';

export function getPaddleInstance() {
  const paddleOptions: PaddleOptions = {
    environment: (process.env.NEXT_PUBLIC_PADDLE_ENV as Environment) ?? Environment.sandbox,
    logLevel: process.env.NODE_ENV === 'production' ? LogLevel.error : LogLevel.error,
  };

  const apiKey = process.env.PADDLE_API_KEY;
  if (!apiKey) {
    throw new Error('PADDLE_API_KEY is missing');
  }

  return new Paddle(apiKey, paddleOptions);
}
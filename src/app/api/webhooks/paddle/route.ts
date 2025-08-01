// src/app/api/webhooks/paddle/route.ts
import { NextRequest } from 'next/server';
import { getPaddleInstance } from '@/lib/paddle/get-paddle-instance';
import { ProcessWebhook } from '@/lib/paddle/proccess-webhook';

const webhookProcessor = new ProcessWebhook();

export async function POST(request: NextRequest) {
  const signature = request.headers.get('paddle-signature') || '';
  const rawRequestBody = await request.text();
  const privateKey = process.env.PADDLE_WEBHOOK_SECRET || '';

  try {
    if (!signature || !rawRequestBody) {
      return Response.json({ error: 'Missing signature or body' }, { status: 400 });
    }

    const paddle = getPaddleInstance();
    const eventData = await paddle.webhooks.unmarshal(rawRequestBody, privateKey, signature);
    const eventName = eventData?.eventType ?? 'Unknown event';

    if (eventData) {
      await webhookProcessor.processEvent(eventData);
    }

    return Response.json({ status: 'success', event: eventName }, { status: 200 });
  } catch (error: any) {
    console.error('Webhook processing failed:', error);
    return Response.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}
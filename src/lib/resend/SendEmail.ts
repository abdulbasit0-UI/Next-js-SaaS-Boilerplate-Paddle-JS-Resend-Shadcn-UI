// src/lib/resend/sendEmail.ts
import WelcomeEmailTemplate from '@/emails/WelcomeEmail';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export const sendWelcomeEmail = async (to: string, name: string) => {
    try {
        const data = await resend.emails.send({
            from: 'Acme <onboarding@resend.dev>',
            to,
            subject: 'Welcome to MySaaS!',
            react: WelcomeEmailTemplate({ name, url: process.env.NEXT_PUBLIC_SITE_URL + '/dashboard' }),
        });
        return data;
    } catch (error) {
        console.error('Error sending email:', error);
        return null;
    }
};
// src/emails/WelcomeTemplate.tsx
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from '@react-email/components';

interface WelcomeEmailProps {
  name: string;
  url: string;
}

export const WelcomeEmailTemplate = ({ name, url }: WelcomeEmailProps) => {
  return (
    <Html>
      <Head />
      <Preview>Welcome to {process.env.NEXT_PUBLIC_APP_NAME}!</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>Welcome, {name}!</Heading>
          <Text style={text}>Thanks for signing up. Let's get started.</Text>
          <Section style={buttonContainer}>
            <Button style={button} href={url}>
              Go to Dashboard
            </Button>
          </Section>
          <Text style={footer}>Sent with ❤️ from {process.env.NEXT_PUBLIC_APP_NAME}</Text>
        </Container>
      </Body>
    </Html>
  );
};

const main = { backgroundColor: '#f6f9fc' };
const container = { padding: '20px', backgroundColor: '#ffffff', margin: '0 auto', maxWidth: '600px', borderRadius: '8px' };
const heading = { fontSize: '24px', fontWeight: 'bold', color: '#1a202c' };
const text = { fontSize: '16px', color: '#4a5568' };
const buttonContainer = { textAlign: 'center' as const, margin: '30px 0' };
const button = { backgroundColor: '#3182ce', padding: '12px 24px', borderRadius: '6px', color: '#ffffff', textDecoration: 'none' };
const footer = { fontSize: '12px', color: '#718096', textAlign: 'center' as const };

export default WelcomeEmailTemplate;
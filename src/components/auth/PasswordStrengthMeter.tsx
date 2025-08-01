// src/components/auth/PasswordStrengthMeter.tsx
import { useState, useEffect } from 'react';

type Strength = 'weak' | 'medium' | 'strong';

const PasswordStrengthMeter = ({ password }: { password: string }) => {
  const [strength, setStrength] = useState<Strength>('weak');

  useEffect(() => {
    if (!password) {
      setStrength('weak');
      return;
    }

    let score = 0;
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[@$!%*?&]/.test(password)) score++;

    if (score <= 2) setStrength('weak');
    else if (score <= 4) setStrength('medium');
    else setStrength('strong');
  }, [password]); // Only re-run when password changes

  const bgColor =
    strength === 'weak' ? 'bg-red-500' :
    strength === 'medium' ? 'bg-yellow-500' :
    'bg-green-500';

  return (
    <div className="space-y-1 mt-1">
      <div className="h-1 w-full bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ease-in-out ${bgColor}`}
          style={{
            width:
              strength === 'weak' ? '30%' :
              strength === 'medium' ? '60%' : '100%',
          }}
        />
      </div>
      <p className="text-xs text-gray-600">
        Password strength:{' '}
        <span className={`font-medium ${
          strength === 'weak' ? 'text-red-600' :
          strength === 'medium' ? 'text-yellow-600' : 'text-green-600'
        }`}>
          {strength.charAt(0).toUpperCase() + strength.slice(1)}
        </span>
      </p>
    </div>
  );
};

export default PasswordStrengthMeter;
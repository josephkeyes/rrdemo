import { forwardRef, useState } from 'react';
import { Input, type InputProps } from './Input';

/* Controlled numeric inputs with display formatting for compensation, equity,
   percentages and phone numbers — common across recruiting workflows. */

export interface CurrencyInputProps
  extends Omit<InputProps, 'value' | 'onChange' | 'type'> {
  value: number | null;
  onChange: (value: number | null) => void;
  currencySymbol?: string;
}

export const CurrencyInput = forwardRef<HTMLInputElement, CurrencyInputProps>(
  ({ value, onChange, currencySymbol = '$', ...props }, ref) => {
    const [focused, setFocused] = useState(false);
    const display =
      value == null
        ? ''
        : focused
          ? String(value)
          : new Intl.NumberFormat('en-US').format(value);
    return (
      <Input
        ref={ref}
        inputMode="numeric"
        leadingIcon={<span className="text-fg-subtle">{currencySymbol}</span>}
        value={display}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => {
          const raw = e.target.value.replace(/[^0-9.]/g, '');
          onChange(raw === '' ? null : Number(raw));
        }}
        {...props}
      />
    );
  },
);
CurrencyInput.displayName = 'CurrencyInput';

export interface PercentageInputProps
  extends Omit<InputProps, 'value' | 'onChange' | 'type'> {
  value: number | null;
  onChange: (value: number | null) => void;
}

export const PercentageInput = forwardRef<HTMLInputElement, PercentageInputProps>(
  ({ value, onChange, ...props }, ref) => (
    <Input
      ref={ref}
      inputMode="decimal"
      addon="%"
      value={value == null ? '' : String(value)}
      onChange={(e) => {
        const raw = e.target.value.replace(/[^0-9.]/g, '');
        const num = raw === '' ? null : Math.min(100, Number(raw));
        onChange(num);
      }}
      {...props}
    />
  ),
);
PercentageInput.displayName = 'PercentageInput';

export interface PhoneInputProps
  extends Omit<InputProps, 'value' | 'onChange' | 'type'> {
  value: string;
  onChange: (value: string) => void;
}

/** Lightweight US phone formatter: (xxx) xxx-xxxx. */
function formatPhone(input: string): string {
  const digits = input.replace(/\D/g, '').slice(0, 10);
  const len = digits.length;
  if (len < 4) return digits;
  if (len < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  ({ value, onChange, ...props }, ref) => (
    <Input
      ref={ref}
      type="tel"
      inputMode="tel"
      placeholder="(555) 000-0000"
      value={formatPhone(value)}
      onChange={(e) => onChange(e.target.value.replace(/\D/g, '').slice(0, 10))}
      {...props}
    />
  ),
);
PhoneInput.displayName = 'PhoneInput';

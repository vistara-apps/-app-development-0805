import { LucideIcon } from 'lucide-react';
import { cn } from '../../utils/cn';

interface NumberInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  icon?: LucideIcon;
  currency?: string;
  suffix?: string;
  className?: string;
}

export function NumberInput({
  label,
  value,
  onChange,
  placeholder,
  icon: Icon,
  currency,
  suffix,
  className
}: NumberInputProps) {
  return (
    <div className={cn('space-y-1', className)}>
      <label className="label">{label}</label>
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary">
            <Icon size={16} />
          </div>
        )}
        <input
          type="number"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            'input',
            Icon ? 'pl-10' : '',
            (currency || suffix) ? 'pr-12' : ''
          )}
        />
        {(currency || suffix) && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-secondary text-sm">
            {currency && '$'} {suffix}
          </div>
        )}
      </div>
    </div>
  );
}
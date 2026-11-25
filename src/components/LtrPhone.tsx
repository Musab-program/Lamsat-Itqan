import React from 'react';

interface LtrPhoneProps {
  value: string;
  className?: string;
}

export default function LtrPhone({ value, className = '' }: LtrPhoneProps) {
  return (
    <span
      dir="ltr"
      className={`dir-ltr inline-block whitespace-nowrap tabular-nums ${className}`}
    >
      {value}
    </span>
  );
}

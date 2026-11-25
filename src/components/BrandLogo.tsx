import React from 'react';

interface BrandLogoProps {
  className?: string;
}

export default function BrandLogo({ className = 'w-11 h-11' }: BrandLogoProps) {
  return (
    <img
      src="/images/icon.png"
      alt="شعار مؤسسة لمسة إتقان للمقاولات العامة"
      className={`object-cover object-center select-none ${className}`}
    />
  );
}

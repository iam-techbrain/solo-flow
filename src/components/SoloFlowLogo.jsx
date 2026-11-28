import React from 'react';

export default function SoloFlowLogo({ className = '' }) {
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src="/logo.png"
        alt="Solo Flow Logo"
        className="h-9 w-auto object-contain select-none"
      />
    </div>
  );
}

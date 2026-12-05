import React from 'react';

export const BackgroundBackdrop: React.FC = () => {
  return (
    <div
      className="fixed inset-0 pointer-events-none -z-10 overflow-hidden bg-[#16161A]"
      style={{
        backgroundColor: '#16161A',
      }}
      aria-hidden="true"
    >
      {/* Subtle fine tech grid */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Delicate static ambient glows in corners */}
      <div className="absolute -top-24 -left-24 w-[380px] h-[380px] bg-red-500/[0.04] rounded-full blur-[140px]" />
      <div className="absolute top-1/3 -right-24 w-[380px] h-[380px] bg-blue-500/[0.04] rounded-full blur-[140px]" />
      <div className="absolute -bottom-24 left-1/4 w-[380px] h-[380px] bg-emerald-500/[0.035] rounded-full blur-[140px]" />
    </div>
  );
};

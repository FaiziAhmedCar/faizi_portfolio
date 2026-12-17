import React from "react";

const Button = ({ name, isBeam = false, containerClass }) => {
  return (
    <button
      className={`btn group relative overflow-hidden border border-black-500/40 hover:border-indigo-500/50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-500/15 ${containerClass}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />
      {isBeam && (
        <span className="relative z-10 flex items-center justify-center h-4 w-4">
          <span className="btn-ping" />
          <span className="btn-ping_dot" />
        </span>
      )}
      <span className="relative z-10">{name}</span>
    </button>
  );
};

export default Button;

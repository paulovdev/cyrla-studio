import React from "react";

export const Chair = ({ className = "" }) => (
  <svg
    width="82"
    height="82"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-[82px] h-[82px] max-lg:w-[52px] max-lg:h-[52px] text-white ${className}`}
  >
    <path
      d="M32 4C32 22 42 32 60 32C42 32 32 42 32 60C32 42 22 32 4 32C22 32 32 22 32 4Z"
      fill="currentColor"
    />
  </svg>
);

export const Chair3D = () => {
  const layers = 12;
  const depth = 1.5;

  return (
    <div
      className="relative flex items-center justify-center cursor-pointer select-none"
      style={{ transformStyle: "preserve-3d" }}
    >
      {Array.from({ length: layers }).map((_, i) => {
        const zOffset = (i - (layers - 1) / 2) * depth;
        const isFrontOrBack = i === 0 || i === layers - 1;

        return (
          <div
            key={i}
            className="absolute"
            style={{
              transform: `translateZ(${zOffset}px)`,
              backfaceVisibility: "visible",
            }}
          >
            <Chair
              className={`w-[182px] h-[182px] max-lg:w-[82px] max-lg:h-[82px] ${isFrontOrBack ? "text-white!" : "text-white/75!"}`}
            />
          </div>
        );
      })}
    </div>
  );
};

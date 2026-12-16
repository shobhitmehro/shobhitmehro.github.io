import React from "react";

function TechIcon({ name, src, alt, highlighted, invertOnDark, onMouseEnter, onMouseLeave }) {
  return (
    <div
      className="w-8 h-8 flex-shrink-0 flex items-center justify-center group cursor-default"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <img
        src={src}
        alt={alt || name}
        className={`w-full h-full object-contain transition-all duration-200 ${
          invertOnDark ? "dark:invert dark:hue-rotate-180" : ""
        } ${
          highlighted
            ? "opacity-100 grayscale-0"
            : "grayscale opacity-50 group-hover:opacity-100 group-hover:grayscale-0"
        }`}
      />
    </div>
  );
}

export default TechIcon;

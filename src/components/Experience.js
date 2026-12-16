import React from "react";

const join = (...parts) => parts.filter(Boolean).join(" · ");

function Experience({
  role,
  company,
  type,
  dates,
  location,
  mode,
  description,
  image,
  techStack,
  setHighlightedTech,
}) {
  return (
    <div
      className="flex items-start gap-4 p-4 rounded-lg border border-gray-200 dark:border-zinc-700 bg-white/60 dark:bg-zinc-900 hover:border-gray-300 dark:hover:border-zinc-500 hover:shadow-sm transition-all duration-200"
      onMouseEnter={() => setHighlightedTech && techStack && setHighlightedTech(techStack)}
      onMouseLeave={() => setHighlightedTech && setHighlightedTech([])}
    >
      <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-md bg-gray-100 dark:bg-zinc-800 p-2">
        {image ? (
          <img src={image} alt={`${company} logo`} className="w-full h-full object-contain" />
        ) : (
          <span className="text-base font-semibold text-gray-500 dark:text-gray-400">
            {company.charAt(0)}
          </span>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
          <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100 leading-snug">
            {role}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap sm:flex-shrink-0 order-last sm:order-none mt-0.5 sm:mt-0">
            {dates}
          </p>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-0.5">{join(company, type)}</p>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-0.5">{join(location, mode)}</p>

        {description && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{description}</p>
        )}

        {techStack && techStack.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 text-xs rounded bg-gray-100 dark:bg-zinc-800 text-gray-500 dark:text-gray-400 font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Experience;

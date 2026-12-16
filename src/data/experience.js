import { amazonLogo, metaLogo, umassLogo, fidLogo } from "../assets/images";

// Most recent first. `techStack` names that match a tech icon (e.g. "AWS")
// highlight that icon when the card is hovered.
export const experience = [
  {
    role: "Software Engineer Intern",
    company: "Amazon",
    type: "Internship",
    dates: "Sep – Dec 2026",
    location: "Seattle, WA",
    mode: "On-site",
    description: "Seller Assistant Agent",
    image: amazonLogo,
    techStack: ["MCP", "AWS"],
  },
  {
    role: "Software Engineer Intern",
    company: "Meta",
    type: "Internship",
    dates: "Jun – Aug 2026",
    location: "Menlo Park, CA",
    mode: "On-site",
    description: (
      <>
        Working on{" "}
        <a
          href="https://pyrefly.org"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#f05a00] dark:text-[#ff8a1f] hover:opacity-80 transition-opacity"
        >
          Pyrefly
        </a>
        , a fast type checker and language server for Python
      </>
    ),
    image: metaLogo,
    techStack: ["Rust"],
  },
  {
    role: "Undergraduate Course Assistant",
    company: "Manning CICS, UMass Amherst",
    dates: "Aug – Dec 2025",
    location: "Amherst, MA",
    description: "CS 446: Search Engines",
    image: umassLogo,
    techStack: ["Python"],
  },
  {
    role: "Software Engineer Intern",
    company: "Fidelity Investments",
    type: "Internship",
    dates: "Jun – Aug 2025",
    location: "Westlake, TX",
    mode: "On-site",
    description: "Fidelity Fund Tech",
    image: fidLogo,
    techStack: ["Spring", "TypeScript", "Java", "Git"],
  },
];

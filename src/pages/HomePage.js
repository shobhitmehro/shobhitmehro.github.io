import React, { useState } from "react";
import Header from "../components/Header";
import Experience from "../components/Experience";
import Footer from "../components/Footer";
import TechIcon from "../components/TechIcon";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import { techIcons } from "../constants/icons";
import { experience } from "../data/experience";

function HomePage() {
  const [highlightedTech, setHighlightedTech] = useState([]);
  const [tooltip, setTooltip] = useState(null);

  const showTooltip = (name, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTooltip({ name, x: rect.left + rect.width / 2, y: rect.top - 8 });
  };

  return (
    <div className="min-h-screen w-full bg-stone-50 dark:bg-zinc-900 flex justify-center px-6 md:px-20">
      <div className="max-w-3xl w-full">
        <Header />
        <section className="mt-5">
          <h1 className="text-3xl font-semibold text-gray-800 dark:text-gray-100">
            Shobhit Mehrotra
          </h1>
          <div className="flex space-x-4 pt-4">
            <a
              href="mailto:shobhitmehro@umass.edu"
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition duration-200"
            >
              <FaEnvelope className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/shobhit-m"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition duration-200"
            >
              <FaLinkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/shobhitmehro"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-green-500 dark:hover:text-green-400 transition duration-200"
            >
              <FaGithub className="w-5 h-5" />
            </a>
          </div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            I study computer science at UMass Amherst with an expected graduation date in 2027.
            I'm interested in systems, infrastructure, and backend development, and I have
            experience in full-stack development. Outside of school, I like to play jazz trumpet
            and hit the gym. Feel free to contact me to chat!
          </p>
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-3">
            Languages and Frameworks
          </h2>
          <div className="border border-gray-200 dark:border-zinc-700 rounded-lg p-4">
            <div className="grid grid-cols-8 gap-y-4 justify-items-center sm:flex sm:flex-nowrap sm:gap-x-4 sm:justify-between">
              {techIcons.map((item) => (
                <TechIcon
                  key={item.name}
                  name={item.name}
                  src={item.src}
                  invertOnDark={item.invertOnDark}
                  highlighted={highlightedTech && highlightedTech.includes(item.name)}
                  onMouseEnter={(e) => showTooltip(item.name, e)}
                  onMouseLeave={() => setTooltip(null)}
                />
              ))}
            </div>
          </div>
          {tooltip && (
            <div
              className="fixed z-50 px-2 py-1 text-xs rounded bg-zinc-800 text-white pointer-events-none -translate-x-1/2 -translate-y-full"
              style={{ left: tooltip.x, top: tooltip.y }}
            >
              {tooltip.name}
            </div>
          )}
        </section>

        <section className="mt-6">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-3">
            Experience
          </h2>
          <div className="flex flex-col gap-3">
            {experience.map((job) => (
              <Experience
                key={`${job.company}-${job.dates}`}
                {...job}
                setHighlightedTech={setHighlightedTech}
              />
            ))}
          </div>
        </section>
        <Footer />
      </div>
    </div>
  );
}

export default HomePage;

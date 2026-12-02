"use client";

import { useEffect, useState } from "react";
import TaskbarClock from "../components/TaskbarClock";
import AppWindow from "../components/AppWindow";

const projects = [
  {
    id: "euclide",
    name: "Euclide",
    description:
      "A platform for practice exams and tutoring center management.",
    tech: "Next.js",
    demoUrl: "https://euclide.vercel.app",
  },
  {
    id: "snapquiz",
    name: "SnapQuiz AI",
    description: "A mobile app that turns study notes into practice quizzes.",
    tech: "Flutter",
    contribution:
      "Implemented text extraction from study notes using ML Kit OCR.",
  },
];

const desktopItems = [
  { id: "projects", icon: "📁", label: "Projects" },
  { id: "about", icon: "👤", label: "About Me" },
  { id: "contact", icon: "✉️", label: "Contact" },
];

export default function Home() {
  const [activeWindow, setActiveWindow] = useState(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const activeItem = desktopItems.find((item) => item.id === activeWindow);

  useEffect(() => {
    if (activeWindow === null) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setActiveWindow(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeWindow]);

  return (
    <main className="min-h-screen bg-teal-100 bg-[radial-gradient(circle,#0f766e33_1px,transparent_1px)] bg-size-[20px_20px] p-8 pb-20 text-slate-800">
      <h1 className="text-3xl font-bold">Deni’s Workspace</h1>
      <p className="mt-2">Web and mobile projects by Deni Handika.</p>

      <div className="mt-8 flex flex-row flex-wrap items-start gap-2 sm:flex-col">
        {desktopItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setActiveWindow(item.id);
              setIsMinimized(false);
            }}
            aria-expanded={activeWindow === item.id && !isMinimized}
            className={`flex w-24 cursor-pointer flex-col items-center gap-1 rounded-lg p-2 ${
              activeWindow === item.id
                ? "bg-teal-300 ring-2 ring-teal-700"
                : "hover:bg-teal-200"
            }`}
          >
            <span className="text-5xl" aria-hidden="true">
              {item.icon}
            </span>
            <span className="text-sm font-medium">{item.label}</span>
          </button>
        ))}
      </div>

      {activeItem && (
        <div hidden={isMinimized}>
          <AppWindow
            key={activeWindow}
            icon={activeItem.icon}
            title={activeItem.label}
            onMinimize={() => setIsMinimized(true)}
            onClose={() => setActiveWindow(null)}
          >
            {activeWindow === "projects" && (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {projects.map((project) => (
                  <article
                    key={project.id}
                    className="rounded-lg border border-slate-300 bg-slate-50 p-3"
                  >
                    <h3 className="font-bold">{project.name}</h3>
                    <p className="mt-1 text-sm text-slate-600">
                      {project.description}
                    </p>
                    {project.contribution && (
                      <p className="mt-2 text-sm text-slate-700">
                        <strong>My contribution:</strong> {project.contribution}
                      </p>
                    )}
                    <span className="mt-2 inline-block rounded bg-teal-100 px-2 py-1 text-xs">
                      {project.tech}
                    </span>

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 block w-fit rounded text-sm font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-offset-4"
                      >
                        View live demo ↗
                      </a>
                    )}
                  </article>
                ))}
              </div>
            )}

            {activeWindow === "about" && (
              <div>
                <h3 className="text-lg font-bold">Hi, I’m Deni.</h3>
                <p className="mt-2 leading-relaxed text-slate-700">
                  I study Informatics Management at Politeknik Astra. I build
                  web and mobile apps, from a practice exam platform to an app
                  that turns study notes into quizzes.
                </p>
              </div>
            )}

            {activeWindow === "contact" && (
              <div>
                <h3 className="text-lg font-bold">Let’s connect</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Explore my projects and contributions on GitHub.
                </p>
                <a
                  href="https://github.com/DenHandika"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block rounded-lg bg-teal-700 px-4 py-2 text-sm font-medium text-white hover:bg-teal-800"
                >
                  Visit my GitHub ↗
                </a>
              </div>
            )}
          </AppWindow>
        </div>
      )}

      <footer className="fixed inset-x-0 bottom-0 z-20 flex h-14 items-center gap-3 border-t-2 border-slate-800 bg-teal-200 px-4">
        <span className="font-bold">Deni’s Workspace</span>

        <span aria-hidden="true" className="h-5 w-px bg-teal-700" />

        {activeItem ? (
          <button
            type="button"
            aria-expanded={!isMinimized}
            onClick={() => setIsMinimized((previous) => !previous)}
            className="cursor-pointer rounded px-2 py-1 text-sm hover:bg-teal-300"
          >
            {activeItem.icon} {activeItem.label}
          </button>
        ) : (
          <span className="text-sm">Desktop</span>
        )}
        <TaskbarClock />
      </footer>
    </main>
  );
}

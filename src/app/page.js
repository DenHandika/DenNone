"use client";

import { useEffect, useState } from "react";
import TaskbarClock from "../components/TaskbarClock";
import AppWindow from "../components/AppWindow";
import DesktopIcon from "../components/DesktopIcon";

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
    <main className="relative isolate min-h-dvh bg-[#c7e4df] bg-[linear-gradient(to_right,#344b4514_1px,transparent_1px),linear-gradient(to_bottom,#344b4514_1px,transparent_1px)] bg-size-[32px_32px] p-4 pb-20 text-[#292f2d] sm:p-6 sm:pb-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-40 overflow-hidden sm:h-56"
      >
        <div className="absolute -left-12 top-9 h-12 w-64 rounded-full bg-[#f7f1e5]/70 before:absolute before:-top-8 before:left-10 before:size-20 before:rounded-full before:bg-[#f7f1e5] before:content-[''] after:absolute after:-top-4 after:left-24 after:size-16 after:rounded-full after:bg-[#f7f1e5] after:content-['']" />
        <div className="absolute -right-10 top-16 h-12 w-60 rounded-full bg-[#f7f1e5]/60 before:absolute before:-top-7 before:left-12 before:size-16 before:rounded-full before:bg-[#f7f1e5] before:content-[''] after:absolute after:-top-11 after:left-24 after:size-24 after:rounded-full after:bg-[#f7f1e5] after:content-['']" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[45%] -z-10 -translate-y-1/2 px-4 text-center">
        <h1 className="text-[clamp(1.75rem,8vw,7rem)] font-black tracking-tight text-[#32574d]/25">
          Denn None
        </h1>
        <p className="mt-2 text-xs font-semibold tracking-widest text-[#32574d] sm:text-sm">
          DENI HANDIKA · DIGITAL WORKSPACE
        </p>
      </div>

      <div className="relative z-[1] flex flex-wrap gap-2 sm:min-h-[calc(100dvh-7rem)] sm:w-fit sm:flex-col sm:justify-evenly">
        {desktopItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setActiveWindow(item.id);
              setIsMinimized(false);
            }}
            aria-expanded={activeWindow === item.id && !isMinimized}
            className={`flex w-24 cursor-pointer flex-col items-center gap-2 rounded-lg border-2 p-2 sm:w-28 ${
              activeWindow === item.id
                ? "border-[#344b45] bg-[#a4c7bb]"
                : "border-transparent hover:bg-[#b5d5ca]"
            }`}
          >
            <span
              aria-hidden="true"
              className="grid size-14 place-items-center rounded-xl border-2 border-[#344b45] bg-[#f7f1e5] text-3xl shadow-[3px_3px_0_#344b45] sm:size-20 sm:text-4xl"
            >
              <DesktopIcon name={item.id} />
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

      <footer className="fixed inset-x-0 bottom-0 z-20 flex h-14 items-center gap-3 border-t-[3px] border-[#344b45] bg-[#91ada4] px-4 text-[#252d29]">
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

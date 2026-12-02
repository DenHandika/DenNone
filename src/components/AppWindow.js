import { useRef, useState } from "react";

export default function AppWindow({
  icon,
  title,
  onMinimize,
  onClose,
  children,
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const dragStart = useRef(null);

  function handlePointerDown(event) {
    if (event.button !== 0) return;

    dragStart.current = {
      x: event.clientX - offset.x,
      y: event.clientY - offset.y,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event) {
    if (!dragStart.current) return;

    setOffset({
      x: event.clientX - dragStart.current.x,
      y: event.clientY - dragStart.current.y,
    });
  }

  return (
    <section
      aria-label={title}
      className="fixed z-10 max-h-[80dvh] w-11/12 max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl border-2 border-[#344b45] bg-[#f7f1e5] shadow-[6px_6px_0_#344b45]"
      style={{
        left: `calc(50% + ${offset.x}px)`,
        top: `calc(50% + ${offset.y}px)`,
      }}
    >
      <header className="sticky top-0 z-10 flex items-center justify-between bg-teal-200 px-4 py-2">
        <h2
          className="flex-1 touch-none select-none cursor-grab font-bold active:cursor-grabbing"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onLostPointerCapture={() => {
            dragStart.current = null;
          }}
        >
          <span aria-hidden="true">{icon}</span> {title}
        </h2>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label={`Minimize ${title}`}
            onClick={onMinimize}
            className="cursor-pointer rounded px-2 hover:bg-teal-300"
          >
            −
          </button>
          <button
            type="button"
            aria-label={`Close ${title}`}
            onClick={onClose}
            className="cursor-pointer rounded px-2 hover:bg-teal-300"
          >
            ×
          </button>
        </div>
      </header>

      <div className="p-4">{children}</div>
    </section>
  );
}

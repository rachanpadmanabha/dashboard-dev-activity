import React, { useEffect, useRef, useState } from "react";
import { LuX } from "react-icons/lu";

export interface ToastMessage {
  id: number;
  text: string;
  undo?: () => void;
  /** Move focus to Undo, for when the focused control was just removed. */
  focus?: boolean;
}

/** One message at a time. It waits while hovered or focused. */
const Toast: React.FC<{
  message: ToastMessage | null;
  onDismiss: () => void;
}> = ({ message, onDismiss }) => {
  const [held, setHeld] = useState(false);
  const undoButton = useRef<HTMLButtonElement>(null);
  const dismiss = useRef(onDismiss);
  dismiss.current = onDismiss;

  useEffect(() => {
    if (message?.focus) undoButton.current?.focus();
    if (!message) setHeld(false);
  }, [message]);

  useEffect(() => {
    if (!message || held) return;
    const timer = setTimeout(() => dismiss.current(), 7000);
    return () => clearTimeout(timer);
  }, [message, held]);

  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-30 flex justify-center md:bottom-6 md:left-24 xl:left-64"
    >
      {message && (
        <div
          key={message.id}
          className="toast on-rail pointer-events-auto flex min-h-12 max-w-full items-center gap-1 rounded-lg border border-rail-line bg-rail-raised py-1 pl-4 pr-1 text-rail-ink shadow-lg"
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
          onKeyDown={(e) => e.key === "Escape" && onDismiss()}
        >
          <span className="mr-2 min-w-0 break-words">{message.text}</span>
          {message.undo && (
            <button
              ref={undoButton}
              className="btn px-3 text-accent"
              onClick={() => {
                message.undo?.();
                onDismiss();
              }}
            >
              Undo
            </button>
          )}
          <button
            className="btn w-9 px-0 text-rail-2"
            aria-label="Dismiss"
            onClick={onDismiss}
          >
            <LuX aria-hidden="true" className="size-4" />
          </button>
        </div>
      )}
    </div>
  );
};

export default Toast;

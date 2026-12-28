"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

export function OpenChatButton({
  children,
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={(event) => event.currentTarget.dispatchEvent(new Event("nia:open", { bubbles: true }))}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
}

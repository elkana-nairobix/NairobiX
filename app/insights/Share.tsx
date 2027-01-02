"use client";
import { useEffect, useState } from "react";
import { Share2 } from "lucide-react";
import s from "./journal.module.css";

export function Share({ title, url }: { title: string; url: string }) {
  const [status, set] = useState("");
  useEffect(() => {
    if (status !== "Link copied") return;
    const timer = setTimeout(() => set(""), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  async function share() {
    set("");
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      set("Link copied");
    } catch {
      set("Copy this link");
    }
  }
  return (
    <div className={s.share}>
      <button onClick={share}>
        <Share2 size={17} aria-hidden /> Share
      </button>
      <span role="status">{status}</span>
      {status === "Copy this link" && (
        <input
          aria-label="Article link"
          readOnly
          value={url}
          onFocus={(e) => e.target.select()}
        />
      )}
    </div>
  );
}

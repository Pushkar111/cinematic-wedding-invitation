"use client";

import { useRef, useState } from "react";
import { wedding } from "@/config/wedding";
import "@/styles/tools.css";

function Icon({ path }: { path: string }) {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}

export function GuestTools() {
  const dialog = useRef<HTMLDialogElement>(null);
  const link = useRef<HTMLInputElement>(null);
  const [url, setUrl] = useState("");
  const [nativeShare, setNativeShare] = useState(false);
  const [status, setStatus] = useState("");
  const { title, description } = wedding.share;
  const message = encodeURIComponent(
    [title, description, url].filter(Boolean).join("\n"),
  );

  function open() {
    const current = new URL(window.location.href);
    current.hash = "";
    setUrl(wedding.share.url || current.href);
    setNativeShare(typeof navigator.share === "function");
    setStatus("");
    dialog.current?.showModal();
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied.");
    } catch {
      link.current?.focus();
      link.current?.select();
      setStatus("Copying was blocked. Copy the selected link manually.");
    }
  }

  async function share() {
    setStatus("");
    try {
      await navigator.share({ title, text: description, url });
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      setStatus("Sharing is unavailable here. Try WhatsApp or copy the link.");
    }
  }

  return (
    <div className="guest-tools">
      <a className="action" href="/calendar.ics" download="wedding.ics">
        <Icon path="M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18m-9 3v5m-2.5-2.5h5" />
        Add to calendar
      </a>
      <button
        type="button"
        className="action guest-share"
        aria-haspopup="dialog"
        onClick={open}
      >
        <Icon path="M12 15V3m-4 4 4-4 4 4M7 10H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-2" />
        Share invitation
      </button>
      <dialog
        ref={dialog}
        className="guest-sheet"
        aria-labelledby="guest-sheet-title"
      >
        <button
          type="button"
          className="icon-btn guest-close"
          aria-label="Close sharing options"
          onClick={() => dialog.current?.close()}
        >
          <Icon path="m5 5 14 14M5 19 19 5" />
        </button>
        <h2 id="guest-sheet-title">Share invitation</h2>
        <input
          ref={link}
          type="text"
          aria-label="Invitation link"
          readOnly
          value={url}
          onFocus={(e) => e.currentTarget.select()}
        />
        <div className="guest-options">
          <button type="button" className="action" onClick={copyLink}>
            <Icon path="M9 9h12v12H9zM5 15H3V3h12v2" />
            Copy link
          </button>
          <a
            className="action"
            href={`https://wa.me/?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          {nativeShare && (
            <button className="action" type="button" onClick={share}>
              More options
            </button>
          )}
        </div>
        <p role="status">{status}</p>
      </dialog>
    </div>
  );
}

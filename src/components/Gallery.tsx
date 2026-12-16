"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { wedding, labels } from "@/config/wedding";
import { Arrow, Cross } from "./Marks";
const photos = wedding.gallery;

export function Gallery() {
  const [index, setIndex] = useState(0);
  const box = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  const step = (n: number) =>
    setIndex((i) => (i + n + photos.length) % photos.length);
  if (!photos.length) return null;
  return (
    <section id="gallery" tabIndex={-1}>
      <h2>{labels.gallery}</h2>
      <div className="prints">
        {photos.map(({ src, alt }, i) => (
          <a
            key={src}
            href={src}
            aria-haspopup="dialog"
            onClick={(e) => {
              if (
                e.ctrlKey ||
                e.metaKey ||
                e.shiftKey ||
                !box.current?.showModal
              )
                return;
              e.preventDefault();
              setIndex(i);
              box.current.showModal();
            }}
          >
            <Image src={src} width={615} height={615} alt={alt} unoptimized />
          </a>
        ))}
      </div>
      <dialog
        className="viewer"
        ref={box}
        aria-label="Wedding gallery"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
      >
        <button
          className="icon-btn dismiss"
          onClick={() => box.current?.close()}
          aria-label="Close gallery"
        >
          <Cross />
        </button>
        <div
          className="slide"
          onPointerDown={(e) => {
            if (e.isPrimary) {
              start.current = e.clientX;
              e.currentTarget.setPointerCapture(e.pointerId);
            }
          }}
          onPointerUp={(e) => {
            if (!e.isPrimary || start.current === null) return;
            const delta = e.clientX - start.current;
            if (Math.abs(delta) > 45) step(delta > 0 ? -1 : 1);
            start.current = null;
          }}
          onPointerCancel={() => (start.current = null)}
        >
          <Image
            key={index}
            src={photos[index].src}
            alt={photos[index].alt}
            draggable={false}
            width={615}
            height={615}
            unoptimized
          />
        </div>
        <div className="transport">
          <button
            className="icon-btn"
            aria-label="Previous image"
            onClick={() => step(-1)}
          >
            <Arrow back />
          </button>
          <span aria-live="polite">
            {index + 1} / {photos.length}
          </span>
          <button
            className="icon-btn"
            aria-label="Next image"
            onClick={() => step(1)}
          >
            <Arrow />
          </button>
        </div>
      </dialog>
    </section>
  );
}

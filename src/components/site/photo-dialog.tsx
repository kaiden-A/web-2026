"use client";

import Image from "next/image";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Icon } from "@/components/ui/icon";

export interface PhotoData {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

interface PhotoContextValue {
  openPhoto: (photo: PhotoData, trigger?: HTMLElement | null) => void;
}

const PhotoContext = createContext<PhotoContextValue>({ openPhoto: () => {} });

export function usePhoto() {
  return useContext(PhotoContext);
}

export function PhotoProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [photo, setPhoto] = useState<PhotoData | null>(null);
  const [frameWidth, setFrameWidth] = useState(1040);
  const [origin, setOrigin] = useState({ dx: 0, dy: 0, scale: 1 });
  const pressedOutside = useRef(false);

  const openPhoto = useCallback(
    (next: PhotoData, trigger?: HTMLElement | null) => {
      const rect = trigger?.getBoundingClientRect();
      const targetMax = Math.min(window.innerWidth * 0.92, 1040);
      const maxImageHeight = window.innerHeight * 0.72;
      const aspect = next.width / next.height;
      let imageWidth = targetMax - 24;
      let imageHeight = imageWidth / aspect;
      if (imageHeight > maxImageHeight) {
        imageHeight = maxImageHeight;
        imageWidth = imageHeight * aspect;
      }
      const nextFrameWidth = Math.min(targetMax, imageWidth + 24);
      setFrameWidth(nextFrameWidth);
      setOrigin({
        dx: rect ? rect.left + rect.width / 2 - window.innerWidth / 2 : 0,
        dy: rect ? rect.top + rect.height / 2 - window.innerHeight / 2 : 0,
        scale: rect
          ? Math.max(0.3, Math.min(1, rect.width / nextFrameWidth))
          : 1,
      });
      triggerRef.current = trigger ?? null;
      setPhoto(next);
    },
    [],
  );

  const close = useCallback(() => {
    const trigger = triggerRef.current;
    triggerRef.current = null;
    setPhoto(null);
    if (trigger) trigger.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (photo && !dialog.open) dialog.showModal();
    if (!photo && dialog.open) dialog.close();
  }, [photo]);

  return (
    <PhotoContext.Provider value={{ openPhoto }}>
      {children}
      <dialog
        className="photo-dialog"
        id="photo-dialog"
        ref={dialogRef}
        closedby="any"
        aria-labelledby="photo-dialog-caption"
        style={
          {
            "--photo-dx": `${origin.dx}px`,
            "--photo-dy": `${origin.dy}px`,
            "--photo-scale": `${origin.scale}`,
          } as CSSProperties
        }
        onClose={() => {
          triggerRef.current?.focus({ preventScroll: true });
          triggerRef.current = null;
          setPhoto(null);
        }}
        onPointerDown={(event) => {
          pressedOutside.current = event.target === event.currentTarget;
        }}
        onPointerUp={(event) => {
          if (pressedOutside.current && event.target === event.currentTarget) {
            close();
          }
          pressedOutside.current = false;
        }}
      >
        <div
          className="photo-dialog__frame"
          style={{ width: `${frameWidth}px` }}
        >
          <button
            className="photo-dialog__close icon-btn"
            type="button"
            onClick={close}
            aria-label="Close image"
          >
            <Icon name="i-x" />
          </button>
          <figure className="photo-dialog__figure">
            {photo ? (
              <Image
                className="photo-dialog__image"
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="92vw"
              />
            ) : null}
            <figcaption
              className="photo-dialog__caption"
              id="photo-dialog-caption"
            >
              {photo?.caption ?? ""}
            </figcaption>
          </figure>
          <p className="photo-dialog__credit">
            AI-generated image · fictional people and places
          </p>
        </div>
      </dialog>
    </PhotoContext.Provider>
  );
}

interface PhotoButtonProps extends PhotoData {
  sizes: string;
  priority?: boolean;
  loading?: "eager" | "lazy";
  imageClassName?: string;
}

export function PhotoButton({
  src,
  alt,
  caption,
  width,
  height,
  sizes,
  priority = false,
  loading,
  imageClassName,
}: PhotoButtonProps) {
  const { openPhoto } = usePhoto();
  const ref = useRef<HTMLButtonElement>(null);

  return (
    <button
      className="photo-open"
      type="button"
      ref={ref}
      data-caption={caption}
      aria-label={`View larger: ${caption}`}
      onClick={() =>
        openPhoto({ src, alt, caption, width, height }, ref.current)
      }
    >
      <Image
        className={imageClassName}
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        loading={loading}
        quality={85}
      />
      <span className="photo-open__hint" aria-hidden="true">
        <Icon name="i-plus" />
      </span>
    </button>
  );
}

import Image from "next/image";

interface PhotoPlaceholderProps {
  /** Aspect ratio utility, e.g. "aspect-[4/3]", "aspect-square", "aspect-video" */
  ratio?: string;
  /** Optional label shown inside the empty placeholder */
  label?: string;
  /** Path or URL of the real photo. When set, the photo is shown instead of the placeholder. */
  src?: string;
  /** Alt text for the photo (accessibility / SEO) */
  alt?: string;
  className?: string;
  rounded?: string;
}

/**
 * Photo slot. If `src` is provided it renders the real image (optimized via
 * next/image); otherwise it shows a styled kreko placeholder marking where a
 * photo will go. To add a photo: drop the file in /public/images and pass its
 * path, e.g. src="/images/mi-foto.jpg".
 */
export default function PhotoPlaceholder({
  ratio = "aspect-[4/3]",
  label = "Foto",
  src,
  alt = "",
  className = "",
  rounded = "rounded-3xl",
}: PhotoPlaceholderProps) {
  if (src) {
    return (
      <div className={`relative ${ratio} w-full overflow-hidden ${rounded} ${className}`}>
        <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex ${ratio} w-full items-center justify-center overflow-hidden ${rounded} bg-gradient-to-br from-accent-light to-clean-gray ${className}`}
    >
      <div className="flex flex-col items-center gap-2 text-accent/60">
        <svg
          className="h-10 w-10"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
          />
        </svg>
        <span className="text-xs font-medium uppercase tracking-wider">
          {label}
        </span>
      </div>
    </div>
  );
}

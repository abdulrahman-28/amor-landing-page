import Image from "next/image";

/**
 * Amor logo, served from /public/logo.svg — replace that file to
 * update the logo everywhere (Header + Footer render this component).
 *
 * Height is controlled by the caller via className; `w-auto`
 * preserves the logo's aspect ratio.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/logo.svg"
      alt="Amor"
      width={384}
      height={101}
      priority
      className={`inline-block w-auto ${className}`}
    />
  );
}

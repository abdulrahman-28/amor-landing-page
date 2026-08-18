import { Wordmark } from "@/components/ui/Wordmark";

export function Header() {
  return (
    <header className="flex items-center justify-center px-6 pt-8 pb-2 sm:pt-10">
      <Wordmark className="h-8 sm:h-9" />
    </header>
  );
}

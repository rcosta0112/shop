import Link from "next/link";

/**
 * Renders `profile.intro` (see `content/site.ts`), turning its one `<a>...</a>` placeholder into
 * a real link to `/about`. Not general markdown/HTML parsing — just this one marker.
 */
export function IntroText({ text, className }: { text: string; className?: string }) {
  const parts = text.split(/<a>(.*?)<\/a>/);
  return (
    <p className={className}>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <Link key={i} href="/about" className="text-link-inverse underline-offset-2 hover:underline">
            {part}
          </Link>
        ) : (
          part
        ),
      )}
    </p>
  );
}

const EMAIL = "info@bakakaiju.com";

/** The contact email, rendered as a `mailto:` link — shared so the address stays in one place. */
export function EmailLink() {
  return (
    <a href={`mailto:${EMAIL}`} className="text-link-inverse underline-offset-2 hover:underline">
      {EMAIL}
    </a>
  );
}

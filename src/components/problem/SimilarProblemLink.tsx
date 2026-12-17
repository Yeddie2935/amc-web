import type { ContentLink } from "../../seo/types";

export function SimilarProblemLink({ link }: { link: ContentLink }) {
  return (
    <aside className="fmj-follow-up-practice" aria-label="Follow-up practice">
      <strong>Use the same idea again</strong>
      <p>{link.label}</p>
      <a href={link.path} aria-label={`Try a similar problem: ${link.label}`}>
        Try a similar problem
      </a>
    </aside>
  );
}

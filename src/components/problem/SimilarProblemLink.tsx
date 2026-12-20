import type { ContentLink } from "../../seo/types";

export function SimilarProblemLink({ link }: { link: ContentLink & { isRepeat?: boolean } }) {
  if (link.isRepeat) {
    return (
      <aside className="fmj-follow-up-practice" aria-label="Follow-up practice">
        <strong>You’ve reached the end of this practice trail</strong>
        <p>The next similar problem is one you’ve already visited.</p>
        <a href={link.path}>{link.label}</a>
      </aside>
    );
  }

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

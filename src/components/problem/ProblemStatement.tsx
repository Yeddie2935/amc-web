import type { Problem } from "../../types/amc";
import { getReviewedStatement } from "../../data/reviewedWrittenSolutions";
import type { DiagramInfo } from "../../seo/types";
import { CategoryBadge } from "./CategoryBadge";
import { DifficultyBadge } from "./DifficultyBadge";

interface ProblemStatementProps {
  problem: Problem;
  showTitle?: boolean;
  diagrams?: DiagramInfo[];
}

export function ProblemStatement({ problem, showTitle = true, diagrams }: ProblemStatementProps) {
  return (
    <article className="fmj-problem-statement">
      <div className="fmj-problem-card-top">
        <CategoryBadge category={problem.category} />
        <DifficultyBadge difficulty={problem.difficulty} />
      </div>

      {showTitle && <h2>{problem.title}</h2>}

      {problem.needsDiagram && (!problem.imageUrls || problem.imageUrls.length === 0) && (
        <p className="fmj-diagram-note">
          This problem may rely on a diagram. The final site should use a clean
          recreated diagram instead of a scanned PDF page.
        </p>
      )}

      <p className="fmj-statement-text">{getReviewedStatement(problem)}</p>

      {problem.imageUrls && problem.imageUrls.length > 0 && (
        <div className="fmj-problem-images">
          {problem.imageUrls.map((url, index) => (
            <figure key={url} className="fmj-problem-image-frame">
              <img src={url} alt={diagrams?.[index]?.alt ?? `${problem.title} diagram ${index + 1}`} width={diagrams?.[index]?.width} height={diagrams?.[index]?.height} />
              <figcaption>Diagram {index + 1}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {problem.choices && (
        <ul className="fmj-choice-list">
          {problem.choices.map((choice) => (
            <li key={choice.label}>
              <strong>{choice.label}.</strong> {choice.text}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

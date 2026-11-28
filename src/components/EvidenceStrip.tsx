import Link from "next/link";
import type { PublicMetric } from "@/lib/types";

type EvidenceStripProps = {
  metrics: PublicMetric[];
};

export function EvidenceStrip({ metrics }: EvidenceStripProps) {
  if (!metrics.length) return null;

  return (
    <ul className="mrc-evidence-strip" aria-label="Scoped outcomes">
      {metrics.map((metric) => {
        const body = (
          <>
            <span className="mrc-evidence-strip__value">{metric.value}</span>
            <span className="mrc-evidence-strip__label">{metric.label}</span>
            <span className="mrc-evidence-strip__scope">{metric.scope}</span>
          </>
        );
        return (
          <li key={metric.id}>
            {metric.href ? (
              <Link href={metric.href} className="mrc-evidence-strip__link">
                {body}
              </Link>
            ) : (
              <div className="mrc-evidence-strip__link">{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

import type { ReactNode } from "react";

type Props = { as?: "h1" | "h2"; lines: ReactNode[]; className?: string };

export default function Kinetic({ as: Tag = "h2", lines, className = "title" }: Props) {
  return (
    <Tag className={className} data-kinetic>
      {lines.map((line, i) => (
        <span className="kline" key={i}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

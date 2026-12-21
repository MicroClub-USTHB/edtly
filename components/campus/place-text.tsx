import type { ReactNode } from "react";

type PlaceTextProps = {
  parts: string[];
  end?: ReactNode;
};

export function PlaceText({ parts, end }: PlaceTextProps) {
  return parts.map((part, index) => {
    const last = index === parts.length - 1;
    return (
      <span key={part}>
        <span className="whitespace-nowrap">
          {last ? part : `${part} ·`}
          {last && end}
        </span>
        {!last && " "}
      </span>
    );
  });
}

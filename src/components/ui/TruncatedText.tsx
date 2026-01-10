"use client";

import { useState } from "react";
import clsx from "clsx";

interface TextProps {
  text: string;
  className?: string;
  charLimit?: number;
}

export default function TruncatedText({
  text,
  className,
  charLimit = 220,
}: TextProps) {
  const [expanded, setExpanded] = useState(false);

  const isTruncated = text.length > charLimit;
  const visibleText =
    expanded || !isTruncated ? text : text.slice(0, charLimit) + "…";

  return (
    <div className={clsx("text-white text-center", className)}>
      <p className={expanded ? "" : "line-clamp-3"}>{visibleText}</p>

      {isTruncated && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className={clsx(
            "mt-2 inline-block font-bold cursor-pointer",
            expanded ? "text-accent" : "text-active"
          )}
        >
          {expanded ? "Сховати" : "Читати далі"}
        </button>
      )}
    </div>
  );
}

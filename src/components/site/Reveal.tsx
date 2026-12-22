import type { CSSProperties } from "react";

/** Inline style for a staggered [data-reveal] element */
export const order = (i: number) => ({ "--i": i }) as CSSProperties;

/**
 * Headline whose words rise from behind a mask when it scrolls into view.
 * Splits by word, never by letter, so Hebrew shaping and RTL order stay intact.
 */
export function Words({ text }: { text: string }) {
  return (
    <span data-reveal="words">
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="word-mask">
            <span className="word" style={order(i)}>
              {word}
            </span>
          </span>
        </span>
      ))}
    </span>
  );
}

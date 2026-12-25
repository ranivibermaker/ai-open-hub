import { Fragment, type ReactNode } from "react";

const TOKEN = /(\*\*[^*]+\*\*|==[^=]+==|__[^_]+__)/g;

type RichTextProps = {
  text: string;
};

export function RichText({ text }: RichTextProps) {
  const parts = text.split(TOKEN);

  return (
    <>
      {parts.map((part, index) => {
        const node = renderToken(part);
        return <Fragment key={`${index}-${part}`}>{node}</Fragment>;
      })}
    </>
  );
}

function renderToken(part: string): ReactNode {
  if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
    return <strong className="hl-blue">{part.slice(2, -2)}</strong>;
  }
  if (part.startsWith("==") && part.endsWith("==") && part.length > 4) {
    return <mark className="hl-yellow">{part.slice(2, -2)}</mark>;
  }
  if (part.startsWith("__") && part.endsWith("__") && part.length > 4) {
    return <span className="hl-under">{part.slice(2, -2)}</span>;
  }
  return part;
}

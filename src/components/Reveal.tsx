import type { CSSProperties, ElementType, ReactNode } from "react";
import { useReveal } from "../hooks/useReveal";

interface Props {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
  style?: Record<string, string>;
}

export function Reveal({ children, delay = 0, as: Tag = "div", className = "", style: extra }: Props) {
  const [ref, visible] = useReveal<HTMLElement>();
  const style = { "--d": `${delay}ms`, ...extra } as CSSProperties;
  return (
    <Tag ref={ref} style={style} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </Tag>
  );
}

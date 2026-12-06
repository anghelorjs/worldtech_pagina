/** @jsxRuntime automatic */
export function HeroTitle({ lines }: { lines: readonly string[] }) {
  return <h1 className="wt-title">{lines.map((line, index) => (
    <span className="wt-title-mask" key={line}><span>{line}</span>{index < lines.length - 1 && ' '}</span>
  ))}</h1>;
}

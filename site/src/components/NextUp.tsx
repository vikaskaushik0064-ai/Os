const order: [string, string][] = [
  ["overview", "Overview"],
  ["design", "Design"],
  ["features", "Features"],
  ["privacy", "Privacy"],
  ["specs", "Tech Specs"],
  ["software", "Software"],
];

/** "Next: X" link at the bottom of each page, so pages read as a guided tour. */
export function NextUp({ slug }: { slug: string }) {
  const i = order.findIndex(([s]) => s === slug);
  const [nextSlug, nextLabel] = order[(i + 1) % order.length];
  return (
    <a className="next" href={`#/${nextSlug}`}>
      <span>Next</span>
      <b>{nextLabel}</b>
      <i aria-hidden="true">→</i>
    </a>
  );
}

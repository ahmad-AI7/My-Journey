"use client";

import type { Milestone } from "@/content/site";

export default function Milestones({ items }: { items: Milestone[] }) {
  return (
    <ol className="milestones">
      {items.map((m) => (
        <li key={m.title}>
          <p className="place">{m.place}</p>
          <div>
            <h3>{m.title}</h3>
            <p>{m.detail}</p>
          </div>
          <p className="years">{m.years}</p>
          <button type="button" onClick={() => window.reel?.go(m.scene)} aria-label={`Watch ${m.title} in the film`}>
            Watch
          </button>
        </li>
      ))}
    </ol>
  );
}

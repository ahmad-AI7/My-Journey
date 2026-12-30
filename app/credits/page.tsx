import type { Metadata } from "next";
import { photos } from "@/content/photos";

export const metadata: Metadata = { title: "Credits" };

export default function Credits() {
  return (
    <main className="band credits">
      <a href="/">Back to the journey</a>
      <h1>Credits</h1>
      <h2>Photos</h2>
      <p>From Wikimedia Commons, shown cropped.</p>
      <ul>
        {photos.map((p) => (
          <li key={p.url}>
            <a href={p.url}>{p.name}</a>, {p.by}, {p.licence}
          </li>
        ))}
      </ul>
      <h2>Maps and terrain</h2>
      <p>
        Roads and buildings: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, ODbL. Ground heights:{" "}
        <a href="https://registry.opendata.aws/terrain-tiles/">Terrain Tiles</a> by Mapzen, with SRTM data.
      </p>
      <h2>Surfaces, skies and people</h2>
      <p>
        Public domain (CC0) material from <a href="https://ambientcg.com">ambientCG</a>, <a href="https://polyhaven.com">Poly Haven</a> and{" "}
        <a href="http://www.makehumancommunity.org">MakeHuman</a>.
      </p>
      <h2>Type</h2>
      <p>Marcellus, Figtree and Noto Nastaliq Urdu, all under the SIL Open Font License.</p>
    </main>
  );
}

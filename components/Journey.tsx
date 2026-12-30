"use client";

import { memo, useEffect } from "react";

const BASE = "/journey/";
// Order matters: the scene reads the data the other files define.
const SCRIPTS = ["terrain.js", "city-map.js", "journey-map.js", "people.js", "pictures.js", "scene.js"];

declare global {
  interface Window {
    JOURNEY_BASE?: string;
    journeyLoading?: boolean;
    reel?: { go: (scene: number) => void };
  }
}

const load = (src: string) =>
  new Promise<void>((done, fail) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => done();
    s.onerror = () => fail(new Error("Could not load " + src));
    document.body.append(s);
  });

function Journey() {
  useEffect(() => {
    if (window.journeyLoading) return;
    window.journeyLoading = true;
    window.JOURNEY_BASE = BASE;
    (async () => {
      for (const name of SCRIPTS) await load(BASE + name);
    })().catch((e) => {
      console.error(e);
      const m = document.querySelector("#msg");
      if (m) m.textContent = "The journey could not load. Please refresh the page.";
    });
  }, []);

  return (
      <div id="film"><div id="stage">
      <canvas id="c" aria-label="Animated 3D journey from a village in a green valley, through schools in Islamabad, to a university in Kamra"></canvas><div id="shade"></div><div id="veil"><b id="yr"></b></div>
      <div id="tags"></div><div id="bub"></div>
      <section className="cap"><p className="ur" lang="ur" dir="rtl">میرا گاؤں</p><h1>Hometown</h1><p>Haripur district, Khyber Pakhtunkhwa</p></section>
      <section className="cap"><h2>First school</h2><p>In the village, for my first year or two.</p></section>
      <section className="cap"><p className="ur" lang="ur" dir="rtl">اسلام آباد</p><h2>The move to Islamabad</h2><p>From Haripur, past Taxila, to the capital.</p></section>
      <section className="cap"><h2>Jinnah Public School</h2><p>Junior nursery to Class 2, in Sector I-10/1.</p></section>
      <section className="cap"><h2>IMCB F-7/3</h2><p>Class 3 to Class 10.<br />Matric, 2016 to 2018.</p></section>
      <section className="cap"><h2>Punjab College</h2><p>Pre-engineering, 2018 to 2020.</p></section>
      <section className="cap"><h2>Air University</h2><p>BS Computer Science, 2020 to 2024.<br />Aerospace and Aviation Campus, Kamra.</p></section>
      <section className="cap"><h2>The journey goes on</h2></section>
      <figure id="photo"><img alt="" /><b></b><small><a></a></small></figure>
      <p id="credit">Terrain: <a href="https://registry.opendata.aws/terrain-tiles/">Mapzen, SRTM</a>. Roads, buildings: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a></p><button id="do" tabIndex={-1}></button><div id="play2"><p id="say" role="status"></p><div id="keys"></div></div><div id="bar"><button id="play">Play</button><nav id="nav" aria-label="Scenes"></nav></div>
      <div id="msg" role="status"><p>Building the journey<br /><span>{"\u00a0"}</span></p></div>
      </div></div>
  );
}

// The scene script owns this markup once it runs, so React must not redraw it.
export default memo(Journey, () => true);

import assert from "node:assert/strict";
import { test } from "vitest";

import * as D from "../src/index.ts";
import { flipSvg } from "../src/emblems/emblem.flip.ts";
import { wellFormed } from "./helpers.ts";

const YAWS = [-180, -135, -90, -45, 0, 30, 45, 90, 135, 180, 270, 360, 1000];
const lathe = D.EMBLEM_IDS.filter((id) => D.emblemInfo(id).kind === "lathe");

/** The body pieces of a drawing: the paths filled from a gradient, which are the silhouette of a cup at every yaw. */
const pieces = (svg: string): string[] => [...svg.matchAll(/<path d="(M[^"]*Q[^"]*z)" fill="url\(#dgsc/g)].map((m) => m[1] as string);

test("every emblem is finite and well formed at every yaw and pitch, in every style", () => {
  for (const id of D.EMBLEM_IDS) {
    for (const style of D.EMBLEM_STYLES) {
      for (const yaw of YAWS) {
        for (const pitch of [0, 12, 40, -20, 1000]) {
          const svg = D.emblemFrame(id, { yaw, pitch, style });
          assert.doesNotMatch(svg, /NaN|undefined|Infinity/, `${id} ${style} ${yaw} ${pitch}`);
          assert.equal(wellFormed(svg), null, `${id} ${style} ${yaw} ${pitch}`);
        }
      }
    }
  }
}, 120_000);

test("no turn is the still drawing for every emblem that turns, and a turn that is not a number is no turn", () => {
  for (const id of D.EMBLEM_IDS) {
    // A ball that is turning has no grain, so its resting turn is the still drawing with the grain left out.
    // A frame is in the box of the turn, which is the still's own box for every emblem but a few cups; `turnBox: true` draws the still in it.
    const still = D.emblemInfo(id).kind === "ball" ? D.renderEmblem(id, { grain: false }) : D.renderEmblem(id, { turnBox: true });
    assert.equal(D.emblemFrame(id, { yaw: 0, pitch: 0 }), still, id);
    assert.equal(D.emblemFrame(id, { yaw: Number.NaN, pitch: Infinity }), still, id);
    assert.equal(D.emblemFrame(id, { yaw: "90" as never }), still, id);
  }
});

test("a body of revolution keeps its outline at every yaw and moves its light", () => {
  assert.ok(lathe.length >= 12, "the trophies that are bodies of revolution");
  for (const id of lathe) {
    const still = pieces(D.renderEmblem(id));
    // A stand with flat faces has no round pieces: its faces are tested below.
    if (id === "trophy:football") continue;
    // ... and so has a body whose every solid has flat faces (the pylon of a trophy).
    if (((D.emblemModel(id) as { solids?: { sides?: number }[] } | null)?.solids ?? []).every((solid) => solid.sides !== undefined)) continue;
    assert.ok(still.length > 0, id);
    // A solid that stands off the axis (`at`: the second goblet of a trophy, the legs of a figure) goes round it, so the outline of such an emblem is the profile's only for the solids on the axis.
    const off = ((D.emblemModel(id) as { solids?: { at?: unknown }[] } | null)?.solids ?? []).some((solid) => solid.at !== undefined);
    for (const yaw of [20, 90, 200]) {
      if (!off) assert.deepEqual(pieces(D.emblemFrame(id, { yaw })), still, `${id} ${yaw}`);
      assert.notEqual(D.emblemFrame(id, { yaw }), D.renderEmblem(id), `${id} ${yaw}`);
    }
    assert.equal(D.emblemFrame(id, { yaw: 360 }), D.renderEmblem(id, { turnBox: true }), id);
  }
});

test("the light slides with the yaw: the gradient of a turned cup is another gradient", () => {
  const gradient = (svg: string): string => /<linearGradient id="(dgsc[a-z0-9]+)"/.exec(svg)?.[1] as string;
  const a = gradient(D.emblemFrame("trophy:hockey-cup", { yaw: 0 }));
  const b = gradient(D.emblemFrame("trophy:hockey-cup", { yaw: 90 }));
  const c = gradient(D.emblemFrame("trophy:hockey-cup", { yaw: -90 }));
  assert.equal(new Set([a, b, c]).size, 3);
});

test("a handle goes to the side it is turned toward, and is drawn behind the cup when it is on the far side", () => {
  const handles = (svg: string): string[] => [...svg.matchAll(/<path d="(M[\d. ]+C[^"]*)" stroke-width/g)].map((m) => m[1] as string);
  const still = handles(D.renderEmblem("trophy:tennis-cup"));
  assert.equal(still.length, 2, "one outer stroke for each of two handles");
  assert.notDeepEqual(handles(D.emblemFrame("trophy:tennis-cup", { yaw: 90 })), still);
  // At a half turn the handles are the other way round, so they are the same two shapes mirrored in a different order.
  const behind = D.emblemFrame("trophy:tennis-cup", { yaw: 120 });
  assert.ok(behind.indexOf("C") < behind.indexOf('fill="url(#dgsc'), "a handle on the far side comes before the body");
});

test("a stand with flat faces shows the faces that look toward the eye, lit by which way they face", () => {
  const faces = (svg: string): string[] => [...svg.matchAll(/<path d="(M[\d. ]+L[\d. ]+L[\d. ]+L[\d. ]+z)" fill="(#[0-9a-f]{6})"/g)].map((m) => m[2] as string);
  const rest = faces(D.renderEmblem("trophy:football"));
  assert.ok(rest.length >= 4, "two faces for each of the stand and its steps");
  assert.notDeepEqual(faces(D.emblemFrame("trophy:football", { yaw: 60 })), rest);
  assert.ok(new Set(rest).size > 1, "the faces are lit differently");
});

test("the baseball trophy has thirty poles, half of them behind the ball and half in front", () => {
  const svg = D.renderEmblem("trophy:baseball", { style: "line" });
  const poles = [...svg.matchAll(/<path d="((?:M[\d. ]+L[\d. ]+){3,})" stroke="currentColor" stroke-width="1.2"\/>/g)].map((m) => (m[1] as string).split("M").length - 1);
  assert.equal(poles.reduce((a, b) => a + b, 0), 30);
  assert.equal(poles.length, 2);
  assert.ok(poles.every((n) => n >= 10 && n <= 20), poles.join(" "));
});

test("a ball on a stand turns its seams: the net of the basketball and the globe's meridians move", () => {
  assert.notEqual(D.emblemFrame("trophy:basketball", { yaw: 45 }), D.renderEmblem("trophy:basketball"));
  assert.notEqual(D.emblemFrame("trophy:globe", { yaw: 45 }), D.renderEmblem("trophy:globe"));
  assert.notEqual(D.emblemFrame("trophy:soccer-ball", { yaw: 45 }), D.renderEmblem("trophy:soccer-ball"));
});

test("a tilt shows more of the top of a dish and less of it when it is lowered", () => {
  const rim = (svg: string): number => Number(/<ellipse cx="32" cy="[\d.]+" rx="[\d.]+" ry="([\d.]+)" fill="#[0-9a-f]{6}"\/><ellipse/.exec(svg)?.[1]);
  assert.ok(rim(D.emblemFrame("trophy:bowl", { pitch: 30 })) > rim(D.emblemFrame("trophy:bowl", { pitch: 0 })));
  assert.ok(rim(D.emblemFrame("trophy:bowl", { pitch: -10 })) < rim(D.emblemFrame("trophy:bowl", { pitch: 0 })));
});

test("a medal flips like a coin: its back is plain, it is edge on at a quarter turn, and it repeats every 360", () => {
  const front = D.renderEmblem("medal:gold");
  const back = D.emblemFrame("medal:gold", { yaw: 180 });
  assert.notEqual(front, back);
  assert.ok(!back.includes("M32 34L34.29 39.84"), "the back has no star");
  for (const stripe of ["#0085c7", "#f4c300", "#1b1b1b", "#009f3d", "#df0024"]) assert.ok(back.includes(stripe), `the ribbon is there from behind too: ${stripe}`);
  assert.match(D.emblemFrame("medal:gold", { yaw: 90 }), /scale\(0\.02 1\)/);
  assert.match(D.emblemFrame("medal:gold", { pitch: 60 }), /scale\(1 0\.5\)/);
  assert.equal(D.emblemFrame("medal:gold", { yaw: 40 }), D.emblemFrame("medal:gold", { yaw: 400 }));
  assert.match(D.emblemFrame("medal:gold", { yaw: 45 }), /<feOffset in="s" dx="-2\.12" dy="0" result="o8"\/>/, "the rim shows as it turns, on the left for a positive yaw");
  assert.match(D.emblemFrame("medal:gold", { yaw: -45 }), /<feOffset in="s" dx="2\.12" dy="0" result="o8"\/>/, "and on the right for a negative one");
});

test("the ribbon of a medal has the five stripes of a games and draws no rings", () => {
  const svg = D.renderEmblem("medal:silver");
  for (const stripe of ["#0085c7", "#f4c300", "#1b1b1b", "#009f3d", "#df0024"]) assert.ok(svg.includes(stripe), stripe);
  // The only round shapes are the disc, its bevel, and the inner ring of the back: no interlocking circles.
  assert.equal((svg.match(/a[\d.]+ [\d.]+ 0 1 0/g) ?? []).length, 2 * 2 + 0, "the disc and its bevel, two arcs each");
});

test("a rolling ball and a flipping medal are different kinds, and the kinds are named", () => {
  assert.equal(D.emblemInfo("medal:gold").kind, "flat");
  assert.equal(D.emblemInfo("ball:soccer").kind, "ball");
  assert.equal(D.emblemInfo("trophy:hockey-cup").kind, "lathe");
  assert.equal(D.emblemInfo("sport:nhl").kind, "icon");
  assert.equal(D.emblemInfo("trophy:cup").source, "ours");
  assert.equal(D.emblemInfo("trophy:cup").kind, "icon");
  assert.equal(D.emblemInfo("trophy:hockey-cup").source, "ours");
});

const flatTurned = D.EMBLEM_IDS.filter((id) => ["flat", "icon", "gear"].includes(D.emblemInfo(id).kind));

test("every flat emblem, pictogram, award, piece of gear and pennant turns like a coin: squeezed, with a back, and a rim", () => {
  assert.ok(flatTurned.length >= 85, `${flatTurned.length} ids turn as flat things`);
  for (const id of flatTurned) {
    const still = D.renderEmblem(id);
    for (const style of D.EMBLEM_STYLES) {
      const at = (yaw: number, pitch = 0): string => D.emblemFrame(id, { yaw, pitch, style });
      assert.notEqual(at(60), D.renderEmblem(id, { style }), `${id} ${style} 60`);
      assert.notEqual(at(180), D.renderEmblem(id, { style }), `${id} ${style} 180 is its back`);
      assert.notEqual(at(60), at(-60), `${id} ${style}: the rim is on the side that turns away`);
      assert.equal(at(360), D.renderEmblem(id, { style }), `${id} ${style} 360`);
      assert.equal(at(400), at(40), `${id} ${style} 400 is 40`);
      // Edge on, the face is a sliver and never zero wide, so it cannot divide by nothing.
      assert.doesNotMatch(at(90), /scale\(0 |scale\(-0 /, `${id} ${style} 90`);
      assert.notEqual(at(0, 50), D.renderEmblem(id, { style }), `${id} ${style}: a tilt squeezes it`);
    }
    assert.ok(still.length > 0);
  }
});

test("every kind turns the same way: a positive yaw carries the front toward the right, so a flat thing shows its rim on the left", () => {
  const rimAt = (svg: string): number => {
    const filtered = /<feOffset in="s" dx="(-?[\d.]+)"[^>]*result="o3"/.exec(svg)?.[1];
    if (filtered !== undefined) return Number(filtered);
    return Number(/<g transform="translate\((-?[\d.]+) 0\)">/.exec(svg)?.[1]);
  };
  for (const id of flatTurned) {
    for (const style of D.EMBLEM_STYLES) {
      const at = (yaw: number): string => D.emblemFrame(id, { yaw, style });
      // Not every flat emblem has a rim to see in every style (a flat model with no thickness says none), but one that has shows it on the side the front moves away from.
      const [right, left] = [rimAt(at(60)), rimAt(at(-60))];
      if (Number.isNaN(right) && Number.isNaN(left)) continue;
      assert.ok(right < 0, `${id} ${style}: a turn of +60 degrees puts the rim on the left (${right})`);
      assert.ok(left > 0, `${id} ${style}: a turn of -60 degrees puts it on the right (${left})`);
    }
  }
  // A ball: its front rolls toward the right. The same panel, at 0 and 10 degrees, lies further right.
  const centre = (yaw: number): number[] => {
    const svg = D.emblemFrame("ball:soccer", { yaw });
    return [...svg.matchAll(/<path d="([^"]+)" fill="#1e2025"/g)].map((m) => {
      const xs = (m[1] ?? "").match(/-?\d+(?:\.\d+)?/g)?.filter((_, i) => i % 2 === 0).map(Number) ?? [];
      return (Math.min(...xs) + Math.max(...xs)) / 2;
    });
  };
  const middle = Number(/<circle cx="(-?[\d.]+)"/.exec(D.emblemFrame("ball:soccer", { yaw: 0 }))?.[1]);
  const [before, after] = [centre(0), centre(10)];
  const nearest = (xs: number[], to: number): number => xs.reduce((best, x) => (Math.abs(x - to) < Math.abs(best - to) ? x : best), xs[0] ?? NaN);
  const mid = nearest(before, middle);
  const moved = nearest(after, mid);
  assert.ok(moved > mid, `the ball's panel nearest the middle moves right (${mid} to ${moved})`);
});

test("a turned gear, icon or award squeezes by the cosine, mirrors its back, and has a thin dark rim that is widest edge on", () => {
  for (const id of ["gear:hurley", "gear:tennis-racket", "sport:nhl", "award:crown", "trophy:cup"] as const) {
    const scale = (svg: string): number => Number(/scale\((-?[\d.]+) /.exec(svg)?.[1]);
    assert.equal(scale(D.emblemFrame(id, { yaw: 60 })), 0.5, id);
    assert.equal(scale(D.emblemFrame(id, { yaw: 120 })), -0.5, `${id}: the back is mirrored`);
    assert.equal(scale(D.emblemFrame(id, { yaw: 90 })), 0.02, id);
    const rim = (svg: string): number => Math.abs(Number(/<feOffset in="s" dx="(-?[\d.]+)"[^>]*result="o3"/.exec(svg)?.[1]));
    assert.ok(rim(D.emblemFrame(id, { yaw: 90 })) > rim(D.emblemFrame(id, { yaw: 30 })), `${id}: the rim is widest edge on`);
    assert.match(D.emblemFrame(id, { yaw: 120 }), /<feColorMatrix in="SourceGraphic" values="0\.8 0 0[^>]*result="d"/, `${id}: the back is a little darker`);
    assert.doesNotMatch(D.emblemFrame(id, { yaw: 60 }), /result="d"/, `${id}: the front is not`);
    assert.match(D.emblemFrame(id, { yaw: 60, style: "line" }), /flood-color="currentColor"/, `${id}: the rim of a line drawing is the page's ink`);
  }
});

test("a pennant shows its own back, not a mirror of the front", () => {
  const flag = D.emblemFrame("pennant:championship", { yaw: 160, engrave: "Champions", year: 2026 });
  assert.ok(!flag.includes("CHAMPIONS") && !flag.includes(">2026<"), "the back of a pennant is plain felt");
  assert.match(flag, /translate\(64 0\) scale\(-1 1\)/, "with the dowel on the other side");
});

test("two turned drawings in one page do not share a filter unless they would draw the same one", () => {
  const id = (svg: string): string => /<filter id="([^"]+)"/.exec(svg)?.[1] as string;
  const box = (ref: D.EmblemId): string => /viewBox="([^"]+)"/.exec(D.renderEmblem(ref))?.[1] as string;
  // A box of 64 and a box of 960 at the same turn: one filter's region would cut the other to nothing.
  const sheet = (viewBox: string): string => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="64" height="64" role="img"><title>x</title><path d="M0 0h10v10z"/></svg>`;
  assert.notEqual(id(flipSvg(sheet("0 0 64 64"), { yaw: 180, pitch: 0 })), id(flipSvg(sheet("0 -960 960 960"), { yaw: 180, pitch: 0 })));
  // The edge is never thinner than a few pixels, so a drawing small enough to need that has a filter of its own; two sizes that both clear it share one.
  assert.equal(id(D.emblemFrame("gear:hurley", { yaw: 120, size: 200 })), id(D.emblemFrame("gear:hurley", { yaw: 120, size: 300 })));
  assert.notEqual(id(D.emblemFrame("gear:hurley", { yaw: 120, size: 20 })), id(D.emblemFrame("gear:hurley", { yaw: 120, size: 200 })));
  const ids = ["sport:nhl", "award:crown", "gear:hurley"] as const;
  const page = ids.map((ref) => id(D.emblemFrame(ref, { yaw: 180 })));
  const boxes = ids.map(box);
  for (let a = 0; a < 3; a++) for (let b = a + 1; b < 3; b++) assert.equal(page[a] === page[b], boxes[a] === boxes[b], `${a} ${b}`);
});

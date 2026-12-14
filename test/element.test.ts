import assert from "node:assert/strict";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import type { DouguEmblem } from "../src/element.ts";
import { emblemFrame, renderEmblem } from "../src/index.ts";

class Stage extends EventTarget {
  innerHTML = "";
  style = { touchAction: "", userSelect: "", cursor: "" };
  attributes = new Map<string, string>();

  getAttribute(name: string): string | null { return this.attributes.get(name) ?? null; }
  setAttribute(name: string, value: string): void { this.attributes.set(name, value); }
  removeAttribute(name: string): void { this.attributes.delete(name); }
}

class Host {
  dataset: Record<string, string> = {};
  attributes = new Map<string, string>();
  isConnected = false;
  attributeChangedCallback?(): void;

  getAttribute(name: string): string | null { return this.attributes.get(name) ?? null; }
  setAttribute(name: string, value: string): void {
    this.attributes.set(name, value);
    this.attributeChangedCallback?.();
  }
  removeAttribute(name: string): void {
    this.attributes.delete(name);
    this.attributeChangedCallback?.();
  }
  attachShadow() { return { innerHTML: "", append: vi.fn() }; }
}

let Element: typeof DouguEmblem;
let stage: Stage;
let setVisible: (visible: boolean) => void;
const disconnect = vi.fn();

beforeEach(async () => {
  stage = new Stage();
  disconnect.mockClear();
  vi.stubGlobal("HTMLElement", Host);
  vi.stubGlobal("document", Object.assign(new EventTarget(), { createElement: () => stage }));
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
      setVisible = (visible) => callback([{ isIntersecting: visible }]);
    }
    observe = vi.fn();
    disconnect = disconnect;
  });
  ({ DouguEmblem: Element } = await import("../src/element.ts"));
});

afterEach(() => vi.unstubAllGlobals());

function connect(attributes: Record<string, string> = {}): DouguEmblem {
  const element = new Element();
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  Object.assign(element, { isConnected: true });
  element.connectedCallback();
  return element;
}

test("the locale attribute reads ja and fr, and anything else is English", async () => {
  connect({ emblem: "medal:gold", locale: "fr" });
  assert.equal(stage.innerHTML, renderEmblem("medal:gold", { locale: "fr" }));
  assert.ok(stage.innerHTML.includes("<title>Médaille d'or</title>"));
  connect({ emblem: "medal:gold", locale: "de" });
  assert.equal(stage.innerHTML, renderEmblem("medal:gold"));
});

test("the element draws on connect and follows valid, empty and invalid attributes", async () => {
  const element = connect();
  assert.equal(element.dataset["state"], "empty");
  assert.equal(stage.innerHTML, "");
  assert.equal(stage.getAttribute("part"), "stage");

  element.setAttribute("emblem", "crest:shield");
  element.setAttribute("variant", "color");
  element.setAttribute("theme", "dark");
  element.setAttribute("size", "128");
  element.setAttribute("tint", "#0b6e4f");
  element.setAttribute("accent", "#ffdd00");
  element.setAttribute("initials", "FC");
  element.setAttribute("locale", "ja");
  element.setAttribute("title", "");
  await Promise.resolve();
  assert.equal(element.dataset["state"], "still");
  const options = { style: "color", theme: "dark", size: 128, tint: "#0b6e4f", accent: "#ffdd00", initials: "FC", locale: "ja", title: false } as const;
  assert.equal(stage.innerHTML, renderEmblem("crest:shield", options));

  element.setAttribute("yaw", "40");
  element.setAttribute("pitch", "10");
  element.setAttribute("roll", "5");
  element.setAttribute("size", "Infinity");
  element.setAttribute("title", "Home club");
  await Promise.resolve();
  assert.equal(stage.innerHTML, emblemFrame("crest:shield", { ...options, size: undefined, title: "Home club", yaw: 40, pitch: 10, roll: 5 }));

  element.setAttribute("emblem", "missing:id");
  await Promise.resolve();
  assert.equal(element.dataset["state"], "error");
  assert.equal(stage.innerHTML, "");

  element.removeAttribute("emblem");
  await Promise.resolve();
  assert.equal(element.dataset["state"], "empty");
  element.disconnectedCallback();
  assert.equal(disconnect.mock.calls.length, 1);
});

test("autoplay pauses off screen, keeps edits, and stops when turned off", async () => {
  const element = connect({ emblem: "ball:soccer", autoplay: "", turnable: "", yaw: "30", speed: "12" });
  const turner = element.turner;
  assert.ok(turner?.playing);
  assert.equal(element.dataset["state"], "live");
  assert.equal(turner.angles.yaw, 30);

  setVisible(false);
  assert.equal(turner.playing, false);
  element.setAttribute("size", "96");
  element.setAttribute("yaw", "60");
  await Promise.resolve();
  assert.equal(element.turner, turner);
  assert.equal(turner.angles.yaw, 60);
  assert.equal(turner.playing, false);
  assert.match(stage.innerHTML, /width="96"/);

  setVisible(true);
  assert.equal(turner.playing, true);
  element.setAttribute("autoplay", "false");
  await Promise.resolve();
  assert.equal(turner.playing, false);
  assert.equal(element.turner, turner);

  element.setAttribute("turnable", "0");
  await Promise.resolve();
  assert.equal(element.turner, undefined);
  assert.equal(element.dataset["state"], "still");
  assert.equal(stage.getAttribute("tabindex"), null);
  assert.equal(turner.play(), false);
});

test("reduced motion prevents autoplay and disconnection discards a queued redraw", async () => {
  vi.stubGlobal("matchMedia", () => ({ matches: true }));
  const element = connect({ emblem: "ball:soccer", autoplay: "" });
  const turner = element.turner;
  assert.ok(turner);
  assert.equal(turner.playing, false);
  const before = stage.innerHTML;

  element.setAttribute("emblem", "trophy:tennis-cup");
  Object.assign(element, { isConnected: false });
  element.disconnectedCallback();
  await Promise.resolve();
  assert.equal(stage.innerHTML, before);
  expect(element.turner).toBeUndefined();
  assert.equal(turner.play(), false);
  assert.equal(disconnect.mock.calls.length, 1);

  Object.assign(element, { isConnected: true });
  element.connectedCallback();
  assert.equal(stage.innerHTML, renderEmblem("trophy:tennis-cup", { turnBox: true }));
  assert.equal(element.turner?.playing, false);
});

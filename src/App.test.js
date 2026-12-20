import React from "react";
import { createRoot } from "react-dom/client";
import { act } from "react";

// Smoke test: the whole page renders without crashing and every
// section is on the page.
beforeAll(() => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
    addListener() {},
    removeListener() {},
  });
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  };
  window.scrollTo = () => {};
  window.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

jest.mock("lenis", () =>
  jest.fn().mockImplementation(() => ({ raf() {}, destroy() {} }))
);

test("renders every section of the portfolio", async () => {
  const { default: App } = await import("./App");
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(<App />);
  });
  ["hero", "about", "work", "journey", "toolbox", "numbers", "contact"].forEach((id) => {
    expect(container.querySelector(`#${id}`)).not.toBeNull();
  });
  expect(container.textContent).toContain("Selected work");
  expect(container.textContent).toContain("FalkorDB");
  expect(container.querySelector('a[href^="https://wa.me/"]')).not.toBeNull();
  expect(container.textContent).toContain("Databiqs");
  act(() => root.unmount());
});

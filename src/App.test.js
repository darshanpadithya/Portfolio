import { render, screen } from "@testing-library/react";
import App from "./App";

beforeAll(() => {
  // jsdom doesn't implement these browser APIs
  window.matchMedia =
    window.matchMedia ||
    (() => ({ matches: false, addListener() {}, removeListener() {} }));
  window.IntersectionObserver =
    window.IntersectionObserver ||
    class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  HTMLCanvasElement.prototype.getContext = () => null;
});

test("renders the hero and the projects", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Darshan/);
  expect(screen.getAllByText("OptiCapture").length).toBeGreaterThan(0);
});

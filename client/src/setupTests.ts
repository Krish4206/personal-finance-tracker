// Extend Jest with React Testing Library's matchers
import "@testing-library/jest-dom";
import "whatwg-fetch";

// Optional: cleanup automatically after each test
import { cleanup } from "@testing-library/react";
afterEach(() => {
  cleanup();
});

// ✅ Polyfill ResizeObserver for Recharts (JSDOM doesn't implement it)
class ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}
(global as any).ResizeObserver = ResizeObserver;

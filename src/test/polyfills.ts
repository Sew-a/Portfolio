// Browser APIs jsdom lacks. A separate setup file so they exist before any app module
// is imported (useAppStore calls matchMedia at import time).
import { MotionGlobalConfig } from "framer-motion";

MotionGlobalConfig.skipAnimations = true;

window.matchMedia = (query: string) =>
  ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }) as MediaQueryList;

class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
window.IntersectionObserver = IntersectionObserverStub as unknown as typeof IntersectionObserver;

URL.createObjectURL = () => "blob:preview";
URL.revokeObjectURL = () => {};

// Node's fetch cannot stream jsdom's File, so a multipart request would hang forever. Use
// Node's own File and FormData so uploads behave as in a browser.
const { File } = await import("node:buffer");
const nativeForm = await new Response(new URLSearchParams()).formData();
Object.assign(globalThis, { File, FormData: nativeForm.constructor });

import { executeLime } from "./runtime";

self.onmessage = (event: MessageEvent<{ code: string }>) => {
  const started = performance.now();
  const result = executeLime(event.data.code);
  self.postMessage({ ...result, elapsed: performance.now() - started });
};

export {};

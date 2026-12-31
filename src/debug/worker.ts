import { record } from "./trace";

self.onmessage = (event: MessageEvent<{ code: string }>) => {
  try {
    self.postMessage(record(event.data.code));
  } catch (error) {
    // syntax errors are thrown before the first step
    const message = error instanceof Error ? error.message : String(error);
    self.postMessage({ steps: [], output: [], error: message });
  }
};

// Dedicated Web Worker for WebLLM so heavy GPU/WASM work never freezes or crashes the main game tab!
import { WebWorkerMLCEngineHandler } from 'https://esm.run/@mlc-ai/web-llm';

const handler = new WebWorkerMLCEngineHandler();
self.onmessage = (msg) => {
  handler.onmessage(msg);
};

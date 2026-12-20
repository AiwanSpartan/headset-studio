// The web viewer normally only needs this tiny decoder. Keep the much larger
// procedural mesh worker for failed downloads and browsers without gzip streams.
import { gunzip, unpack } from "../renderer/scene/mesh-pack.js";

self.onmessage = async ({ data: bytes }) => {
  try {
    const data = unpack(await gunzip(bytes));
    const buffers = [];
    for (const { attrs, index } of Object.values(data)) {
      for (const { array } of Object.values(attrs)) buffers.push(array.buffer);
      if (index) buffers.push(index.buffer);
    }
    self.postMessage(data, buffers);
  } catch {
    self.postMessage(null);
  }
};
